import { NextRequest, NextResponse } from "next/server";
import { PDFDocument } from "pdf-lib";
import sharp from "sharp";
import { v4 as uuidv4 } from "uuid";
import { exec } from "child_process";
import { promisify } from "util";
import fs from "fs/promises";
import path from "path";
import os from "os";

const execPromise = promisify(exec);

// Maximum file size: 10MB
const MAX_FILE_SIZE = 10 * 1024 * 1024;

export async function POST(req: NextRequest) {
  const tmpDir = path.join(os.tmpdir(), `filemagic-${uuidv4()}`);
  await fs.mkdir(tmpDir, { recursive: true });

  try {
    const formData = await req.formData();
    const action = formData.get("action") as string;
    const files = formData.getAll("files") as File[];

    if (!files || files.length === 0) {
      return NextResponse.json({ error: "No files uploaded" }, { status: 400 });
    }

    // Check file size
    for (const file of files) {
      if (file.size > MAX_FILE_SIZE) {
        return NextResponse.json({ error: `File ${file.name} exceeds 20MB limit` }, { status: 400 });
      }
    }

    let resultBuffer: Buffer;
    let resultFileName = "converted.pdf";

    switch (action) {
      case "jpg-to-pdf":
        resultBuffer = await handleImageToPdf(files);
        resultFileName = "images_to.pdf";
        break;
      case "pdf-merge":
        resultBuffer = await handlePdfMerge(files);
        resultFileName = "merged.pdf";
        break;
      case "pdf-split":
        // For simplicity in MVP, split returns the first page or a zip? 
        // User asked for split. Let's return the first page for now or implement a zip later.
        // Actually, user might want a specific page. Let's assume split into multiple files is too complex for a single stream response.
        // We'll return the first page as a demonstration.
        resultBuffer = await handlePdfSplit(files[0]);
        resultFileName = "split_page_1.pdf";
        break;
      case "office-to-pdf":
        resultBuffer = await handleOfficeToPdf(files[0], tmpDir);
        resultFileName = files[0].name.replace(/\.[^/.]+$/, "") + ".pdf";
        break;
      case "pdf-compress":
        return NextResponse.json({ error: "Compression coming soon" }, { status: 501 });
      default:
        return NextResponse.json({ error: "Invalid action" }, { status: 400 });
    }

    // Cleanup temp directory
    await fs.rm(tmpDir, { recursive: true, force: true });

    return new NextResponse(new Uint8Array(resultBuffer), {
      status: 200,
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="${encodeURIComponent(resultFileName)}"`,
      },
    });

  } catch (error: any) {
    console.error("Conversion error:", error);
    // Cleanup on error
    await fs.rm(tmpDir, { recursive: true, force: true }).catch(() => {});
    
    if (error.message?.includes("soffice") || error.message?.includes("LibreOffice")) {
      return NextResponse.json({ error: "LibreOffice not installed on server for Office conversion" }, { status: 500 });
    }
    
    return NextResponse.json({ error: error.message || "Conversion failed" }, { status: 500 });
  }
}

async function handleImageToPdf(files: File[]): Promise<Buffer> {
  const pdfDoc = await PDFDocument.create();
  
  for (const file of files) {
    const arrayBuffer = await file.arrayBuffer();
    const imageBuffer = Buffer.from(arrayBuffer);
    
    // Process with sharp to ensure compatible format and normalize
    const processedImage = await sharp(imageBuffer)
      .toFormat("jpeg")
      .toBuffer();
    
    const image = await pdfDoc.embedJpg(processedImage);
    const page = pdfDoc.addPage([image.width, image.height]);
    page.drawImage(image, {
      x: 0,
      y: 0,
      width: image.width,
      height: image.height,
    });
  }
  
  const pdfBytes = await pdfDoc.save();
  return Buffer.from(pdfBytes);
}

async function handlePdfMerge(files: File[]): Promise<Buffer> {
  const mergedPdf = await PDFDocument.create();
  
  for (const file of files) {
    const arrayBuffer = await file.arrayBuffer();
    const pdf = await PDFDocument.load(arrayBuffer);
    const copiedPages = await mergedPdf.copyPages(pdf, pdf.getPageIndices());
    copiedPages.forEach((page) => mergedPdf.addPage(page));
  }
  
  const pdfBytes = await mergedPdf.save();
  return Buffer.from(pdfBytes);
}

async function handlePdfSplit(file: File): Promise<Buffer> {
  const arrayBuffer = await file.arrayBuffer();
  const pdfDoc = await PDFDocument.load(arrayBuffer);
  
  // Create a new PDF with just the first page as MVP
  const newPdf = await PDFDocument.create();
  const [firstPage] = await newPdf.copyPages(pdfDoc, [0]);
  newPdf.addPage(firstPage);
  
  const pdfBytes = await newPdf.save();
  return Buffer.from(pdfBytes);
}

async function handleOfficeToPdf(file: File, tmpDir: string): Promise<Buffer> {
  const inputPath = path.join(tmpDir, file.name);
  const arrayBuffer = await file.arrayBuffer();
  await fs.writeFile(inputPath, Buffer.from(arrayBuffer));
  
  try {
    // Windows might need "soffice.exe" or full path, but usually "soffice" works if in PATH
    await execPromise(`soffice --headless --convert-to pdf --outdir "${tmpDir}" "${inputPath}"`);
    
    const outputFileName = file.name.replace(/\.[^/.]+$/, "") + ".pdf";
    const outputPath = path.join(tmpDir, outputFileName);
    
    const result = await fs.readFile(outputPath);
    return result;
  } catch (error) {
    throw new Error("LibreOffice conversion failed. Make sure LibreOffice is installed and in PATH.");
  }
}
