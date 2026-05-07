"use client";

import { useState, useCallback } from "react";
import { UploadCloud, File as FileIcon, Loader2, CheckCircle2, Download, AlertCircle } from "lucide-react";

type ConversionState = "idle" | "uploading" | "converting" | "done" | "error";

interface FileUploadProps {
  action: string;
  acceptedTypes: string;
  label: string;
  multiple?: boolean;
}

export default function FileUpload({ action, acceptedTypes, label, multiple = false }: FileUploadProps) {
  const [files, setFiles] = useState<File[]>([]);
  const [state, setState] = useState<ConversionState>("idle");
  const [downloadBlob, setDownloadBlob] = useState<Blob | null>(null);
  const [downloadFileName, setDownloadFileName] = useState<string>("");
  const [errorMsg, setErrorMsg] = useState<string>("");

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const droppedFiles = Array.from(e.dataTransfer.files);
      setFiles(multiple ? [...files, ...droppedFiles] : [droppedFiles[0]]);
      setState("idle");
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const selectedFiles = Array.from(e.target.files);
      setFiles(multiple ? [...files, ...selectedFiles] : [selectedFiles[0]]);
      setState("idle");
    }
  };

  const handleConvert = async () => {
    if (files.length === 0) return;

    setState("converting");
    try {
      const formData = new FormData();
      files.forEach(file => formData.append("files", file));
      formData.append("action", action);

      const res = await fetch("/api/convert", {
        method: "POST",
        body: formData,
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({ error: "Conversion failed" }));
        throw new Error(data.error || "Conversion failed");
      }

      const contentDisposition = res.headers.get("Content-Disposition");
      let fileName = "converted.pdf";
      if (contentDisposition) {
        const match = contentDisposition.match(/filename="(.+)"/);
        if (match) fileName = decodeURIComponent(match[1]);
      }

      const blob = await res.blob();
      setDownloadBlob(blob);
      setDownloadFileName(fileName);
      setState("done");
    } catch (err: any) {
      setState("error");
      setErrorMsg(err.message || "An unexpected error occurred.");
    }
  };

  const handleDownload = () => {
    if (!downloadBlob) return;
    const url = URL.createObjectURL(downloadBlob);
    const a = document.createElement("a");
    a.href = url;
    a.download = downloadFileName;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const reset = () => {
    setFiles([]);
    setState("idle");
    setDownloadBlob(null);
    setDownloadFileName("");
    setErrorMsg("");
  };

  return (
    <div className="w-full max-w-2xl mx-auto mt-8">
      {state === "error" && (
        <div className="mb-4 p-4 bg-red-50 border border-red-200 text-red-700 rounded-xl flex items-center gap-3">
          <AlertCircle className="w-5 h-5 flex-shrink-0" />
          <p>{errorMsg}</p>
        </div>
      )}

      {state === "done" ? (
        <div className="bg-white dark:bg-gray-900 border-2 border-primary-500 rounded-3xl p-8 sm:p-12 text-center shadow-xl shadow-primary-500/10">
          <div className="w-20 h-20 bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="w-10 h-10" />
          </div>
          <h3 className="text-2xl font-bold mb-2">Success!</h3>
          <p className="text-gray-500 dark:text-gray-400 mb-8">Your file is ready for download.</p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button
              onClick={handleDownload}
              className="flex items-center justify-center gap-2 bg-primary-600 hover:bg-primary-700 text-white font-semibold py-3 px-8 rounded-full transition-colors"
            >
              <Download className="w-5 h-5" />
              Download Result
            </button>
            <button
              onClick={reset}
              className="flex items-center justify-center gap-2 bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-200 font-semibold py-3 px-8 rounded-full transition-colors"
            >
              Start New
            </button>
          </div>
        </div>
      ) : (
        <div
          className={`relative border-2 border-dashed rounded-3xl p-8 sm:p-16 text-center transition-all bg-white dark:bg-gray-900 ${
            files.length > 0 ? "border-primary-500 bg-primary-50 dark:bg-primary-900/10" : "border-gray-300 dark:border-gray-700 hover:border-primary-400"
          }`}
          onDragOver={handleDragOver}
          onDrop={handleDrop}
        >
          <input
            type="file"
            accept={acceptedTypes}
            onChange={handleFileChange}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer disabled:cursor-not-allowed"
            disabled={state === "converting"}
            multiple={multiple}
          />
          
          <div className="pointer-events-none">
            {files.length > 0 ? (
              <div className="flex flex-col items-center">
                <FileIcon className="w-16 h-16 text-primary-500 mb-4" />
                <h3 className="text-xl font-semibold mb-1 text-gray-900 dark:text-white truncate max-w-[250px] sm:max-w-md">
                  {files.length === 1 ? files[0].name : `${files.length} files selected`}
                </h3>
                <p className="text-sm text-gray-500 mb-8">
                  {(files.reduce((acc, f) => acc + f.size, 0) / 1024 / 1024).toFixed(2)} MB total
                </p>
              </div>
            ) : (
              <div className="flex flex-col items-center">
                <div className="w-20 h-20 bg-gray-50 dark:bg-gray-800 rounded-full flex items-center justify-center mb-6">
                  <UploadCloud className="w-10 h-10 text-primary-500" />
                </div>
                <h3 className="text-2xl font-bold mb-2 text-gray-900 dark:text-white">
                  {multiple ? "Upload one or more files" : "Choose a file or drag & drop"}
                </h3>
                <p className="text-gray-500 dark:text-gray-400 mb-6">{label}</p>
              </div>
            )}
            
            {files.length > 0 && (state === "idle" || state === "error") && (
              <button
                onClick={(e) => { e.preventDefault(); e.stopPropagation(); handleConvert(); }}
                className="pointer-events-auto bg-primary-600 hover:bg-primary-700 text-white font-semibold py-3 px-10 rounded-full shadow-lg shadow-primary-500/30 transition-all transform hover:scale-105 active:scale-95"
              >
                Process Now
              </button>
            )}

            {state === "converting" && (
              <div className="flex flex-col items-center mt-4">
                <Loader2 className="w-10 h-10 text-primary-600 animate-spin mb-4" />
                <p className="text-primary-600 font-medium text-lg">Converting your files...</p>
                <p className="text-gray-400 text-sm">This may take a few moments</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
