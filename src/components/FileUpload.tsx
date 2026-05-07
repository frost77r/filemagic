"use client";

import { useState, useCallback, useEffect } from "react";
import { UploadCloud, File as FileIcon, Loader2, CheckCircle2, Download, AlertCircle } from "lucide-react";

type ConversionState = "idle" | "uploading" | "converting" | "done" | "error";

interface FileUploadProps {
  conversionType: string;
  acceptedTypes: string;
  label: string;
}

export default function FileUpload({ conversionType, acceptedTypes, label }: FileUploadProps) {
  const [file, setFile] = useState<File | null>(null);
  const [state, setState] = useState<ConversionState>("idle");
  const [downloadUrl, setDownloadUrl] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string>("");
  const [usageCount, setUsageCount] = useState<number>(0);

  useEffect(() => {
    // Load usage count from localStorage
    const today = new Date().toDateString();
    const stored = localStorage.getItem("filemagic_usage");
    if (stored) {
      const data = JSON.parse(stored);
      if (data.date === today) {
        setUsageCount(data.count);
      } else {
        localStorage.setItem("filemagic_usage", JSON.stringify({ date: today, count: 0 }));
      }
    } else {
      localStorage.setItem("filemagic_usage", JSON.stringify({ date: today, count: 0 }));
    }
  }, []);

  const incrementUsage = () => {
    const today = new Date().toDateString();
    const newCount = usageCount + 1;
    setUsageCount(newCount);
    localStorage.setItem("filemagic_usage", JSON.stringify({ date: today, count: newCount }));
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      setFile(e.dataTransfer.files[0]);
      setState("idle");
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setFile(e.target.files[0]);
      setState("idle");
    }
  };

  const handleConvert = async () => {
    if (!file) return;
    if (usageCount >= 3) {
      setState("error");
      setErrorMsg("Daily limit reached (3/3). Please upgrade or try again tomorrow.");
      return;
    }

    setState("uploading");
    
    // Simulate upload progress
    await new Promise((resolve) => setTimeout(resolve, 1000));
    
    setState("converting");
    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("type", conversionType);

      const res = await fetch("/api/convert", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();

      if (!res.ok) throw new Error(data.error || "Conversion failed");

      setDownloadUrl(data.downloadUrl);
      setState("done");
      incrementUsage();
    } catch (err: any) {
      setState("error");
      setErrorMsg(err.message || "An unexpected error occurred.");
    }
  };

  const reset = () => {
    setFile(null);
    setState("idle");
    setDownloadUrl(null);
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
          <h3 className="text-2xl font-bold mb-2">Conversion Complete!</h3>
          <p className="text-gray-500 dark:text-gray-400 mb-8">Your file has been successfully converted.</p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a
              href={downloadUrl || "#"}
              download
              className="flex items-center justify-center gap-2 bg-primary-600 hover:bg-primary-700 text-white font-semibold py-3 px-8 rounded-full transition-colors"
            >
              <Download className="w-5 h-5" />
              Download File
            </a>
            <button
              onClick={reset}
              className="flex items-center justify-center gap-2 bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-200 font-semibold py-3 px-8 rounded-full transition-colors"
            >
              Convert Another
            </button>
          </div>
        </div>
      ) : (
        <div
          className={`relative border-2 border-dashed rounded-3xl p-8 sm:p-16 text-center transition-all bg-white dark:bg-gray-900 ${
            file ? "border-primary-500 bg-primary-50 dark:bg-primary-900/10" : "border-gray-300 dark:border-gray-700 hover:border-primary-400"
          }`}
          onDragOver={handleDragOver}
          onDrop={handleDrop}
        >
          <input
            type="file"
            accept={acceptedTypes}
            onChange={handleFileChange}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer disabled:cursor-not-allowed"
            disabled={state === "uploading" || state === "converting"}
          />
          
          <div className="pointer-events-none">
            {file ? (
              <div className="flex flex-col items-center">
                <FileIcon className="w-16 h-16 text-primary-500 mb-4" />
                <h3 className="text-xl font-semibold mb-1 text-gray-900 dark:text-white truncate max-w-[250px] sm:max-w-md">{file.name}</h3>
                <p className="text-sm text-gray-500 mb-8">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
              </div>
            ) : (
              <div className="flex flex-col items-center">
                <div className="w-20 h-20 bg-gray-50 dark:bg-gray-800 rounded-full flex items-center justify-center mb-6">
                  <UploadCloud className="w-10 h-10 text-primary-500" />
                </div>
                <h3 className="text-2xl font-bold mb-2 text-gray-900 dark:text-white">Choose a file or drag & drop it here</h3>
                <p className="text-gray-500 dark:text-gray-400 mb-6">{label}</p>
              </div>
            )}
            
            {file && (state === "idle" || state === "error") && (
              <button
                onClick={(e) => { e.preventDefault(); e.stopPropagation(); handleConvert(); }}
                className="pointer-events-auto bg-primary-600 hover:bg-primary-700 text-white font-semibold py-3 px-10 rounded-full shadow-lg shadow-primary-500/30 transition-all transform hover:scale-105 active:scale-95"
              >
                Convert Now
              </button>
            )}

            {(state === "uploading" || state === "converting") && (
              <div className="flex flex-col items-center mt-4">
                <Loader2 className="w-10 h-10 text-primary-600 animate-spin mb-4" />
                <p className="text-primary-600 font-medium">
                  {state === "uploading" ? "Uploading file..." : "Converting your file..."}
                </p>
              </div>
            )}
          </div>
        </div>
      )}
      
      <div className="mt-4 text-center text-sm text-gray-500">
        Free usage limit: {usageCount}/3 conversions today.
      </div>
    </div>
  );
}
