import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const formData = await req.formData();
    const file = formData.get("file") as File;
    const type = formData.get("type") as string;

    if (!file) {
      return NextResponse.json({ error: "No file provided" }, { status: 400 });
    }

    // Simulate conversion delay
    await new Promise((resolve) => setTimeout(resolve, 2500));

    // In a real app, this would be the URL to the converted file on S3 or similar
    const mockDownloadUrl = `https://example.com/download/mock-${type}-result.pdf`;

    return NextResponse.json({
      success: true,
      downloadUrl: mockDownloadUrl,
      fileName: `converted-${file.name}`,
    });
  } catch (error) {
    return NextResponse.json(
      { error: "Conversion failed" },
      { status: 500 }
    );
  }
}
