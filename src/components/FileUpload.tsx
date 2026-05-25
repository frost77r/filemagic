"use client";

import { useState } from "react";
import { UploadCloud, File as FileIcon, Loader2, CheckCircle2, Download, AlertCircle } from "lucide-react";

type ConversionState = "idle" | "processing" | "done" | "error";

interface FileUploadProps {
  acceptedTypes: string;
  label: string;
  multiple?: boolean;
  maxSizeMB?: number;
  successMessage?: string;
  onProcess?: (files: File[]) => Promise<{ blob: Blob; fileName: string }>;
  onSuccess?: (result: { blob: Blob; fileName: string }) => void;
  onFileSelect?: (files: File[]) => void;
  children?: React.ReactNode;
}

export default function FileUpload({ acceptedTypes, label, multiple = false, maxSizeMB = 20, successMessage, onProcess, onSuccess, onFileSelect, children }: FileUploadProps) {
  const [files, setFiles] = useState<File[]>([]);
  const [state, setState] = useState<ConversionState>("idle");
  const [downloadBlob, setDownloadBlob] = useState<Blob | null>(null);
  const [downloadFileName, setDownloadFileName] = useState<string>("");
  const [errorMsg, setErrorMsg] = useState<string>("");

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const validateFiles = (incomingFiles: File[]) => {
    for (const file of incomingFiles) {
      if (file.size > maxSizeMB * 1024 * 1024) {
        setErrorMsg(`File ${file.name} exceeds ${maxSizeMB}MB limit`);
        return false;
      }
    }
    setErrorMsg("");
    return true;
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const droppedFiles = Array.from(e.dataTransfer.files);
      if (validateFiles(droppedFiles)) {
        const newFiles = multiple ? [...files, ...droppedFiles] : [droppedFiles[0]];
        setFiles(newFiles);
        setState("idle");
        if (onFileSelect) onFileSelect(newFiles);
      }
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const selectedFiles = Array.from(e.target.files);
      if (validateFiles(selectedFiles)) {
        const newFiles = multiple ? [...files, ...selectedFiles] : [selectedFiles[0]];
        setFiles(newFiles);
        setState("idle");
        if (onFileSelect) onFileSelect(newFiles);
      }
    }
  };

  const handleConvert = async () => {
    if (files.length === 0 || !onProcess) return;

    setState("processing");
    
    // Yield to the main thread so the "processing" spinner can render
    await new Promise((resolve) => setTimeout(resolve, 50));
    
    try {
      const result = await onProcess(files);
      setDownloadBlob(result.blob);
      setDownloadFileName(result.fileName);
      setState("done");
      if (onSuccess) onSuccess(result);
    } catch (err: any) {
      setState("error");
      setErrorMsg(err.message || "An unexpected error occurred during processing.");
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
        <div className="flex flex-col gap-6">
          <div className="bg-white dark:bg-gray-900 border-2 border-primary-500 rounded-3xl p-8 sm:p-12 text-center shadow-xl shadow-primary-500/10">
            <div className="w-20 h-20 bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <h3 className="text-2xl font-bold mb-2">Success!</h3>
            <p className="text-gray-500 dark:text-gray-400 mb-8">
              {successMessage || "Your file has been processed locally and is ready."}
            </p>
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
          {children}
        </div>
      ) : (
        <div
          className={`relative overflow-hidden border-2 border-dashed rounded-3xl p-8 sm:p-16 text-center transition-all bg-white dark:bg-gray-900 ${
            files.length > 0 ? "border-primary-500 bg-primary-50 dark:bg-primary-900/10" : "border-gray-300 dark:border-gray-700 hover:border-primary-400"
          }`}
          onDragOver={handleDragOver}
          onDrop={handleDrop}
        >
          {state === "processing" && (
            <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm rounded-[1.35rem]">
              <Loader2 className="w-12 h-12 text-primary-600 animate-spin mb-4" />
              <p className="text-primary-600 font-bold text-xl mb-1">Processing locally...</p>
              <p className="text-gray-500 dark:text-gray-400 text-sm font-medium">Please keep this tab open</p>
            </div>
          )}

          <input
            type="file"
            accept={acceptedTypes}
            onChange={handleFileChange}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer disabled:cursor-not-allowed z-0"
            disabled={state === "processing"}
            multiple={multiple}
          />
          
          <div className="pointer-events-none relative z-0">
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
                <p className="text-xs text-gray-400 mt-2 italic">Maximum file size: {maxSizeMB}MB</p>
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
          </div>
        </div>
      )}
    </div>
  );
}
