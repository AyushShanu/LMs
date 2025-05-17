"use client"
import { useState } from "react";

export default function Home() {
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [scormUrl, setScormUrl] = useState("");

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleUpload = async () => {
    if (!file) {
      alert("Please select a SCORM ZIP file.");
      return;
    }

    setUploading(true);
    const formData = new FormData();
    formData.append("scormPackage", file);

    try {
      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();
      if (data.success) {
        setScormUrl(data.url);
      } else {
        alert("Upload failed: " + data.message);
      }
    } catch (error) {
      console.error("Upload error:", error);
      alert("An error occurred while uploading.");
    }

    setUploading(false);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 p-6">
      <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-md">
        <h2 className="text-xl font-bold mb-4 text-center">Upload SCORM File</h2>
        
        <input 
          type="file" 
          accept=".zip" 
          onChange={handleFileChange} 
          className="mb-4 w-full border p-2 rounded-md"
        />
        
        <button
          onClick={handleUpload}
          disabled={uploading}
          className="bg-blue-500 text-white px-4 py-2 rounded-lg w-full disabled:opacity-50"
        >
          {uploading ? "Uploading..." : "Upload SCORM"}
        </button>
      </div>

      {scormUrl && (
        <div className="mt-6 text-center">
          <p className="text-green-600 font-bold">SCORM Uploaded Successfully!</p>
          <a href={scormUrl} target="_blank" className="text-blue-600 underline">
            Open SCORM Course
          </a>
        </div>
      )}
    </div>
  );
}
