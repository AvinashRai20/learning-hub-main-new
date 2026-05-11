import React, { useState } from 'react';
import { Upload, FileText, CheckCircle, X } from 'lucide-react';

const UploadSection = () => {
  const [dragActive, setDragActive] = useState(false);
  const [file, setFile] = useState(null);

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setFile(e.dataTransfer.files[0]);
    }
  };

  return (
    <div className="space-y-8 max-w-4xl">
      <div>
        <h1 className="text-3xl font-bold">Upload Notes & PDFs</h1>
        <p className="text-slate-500">Select course and semester to upload study material.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label className="text-sm font-bold text-slate-700">Select Course</label>
          <select className="w-full p-3 bg-white border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500">
            <option>BBA</option>
            <option>BCA</option>
            <option>MBA</option>
            <option>Programming</option>
          </select>
        </div>
        <div className="space-y-2">
          <label className="text-sm font-bold text-slate-700">Select Semester</label>
          <select className="w-full p-3 bg-white border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500">
            <option>Semester 1</option>
            <option>Semester 2</option>
            <option>Semester 3</option>
          </select>
        </div>
      </div>

      <div className="space-y-2">
        <label className="text-sm font-bold text-slate-700">Subject Name</label>
        <input type="text" placeholder="e.g. Marketing Management" className="w-full p-3 bg-white border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500" />
      </div>

      {/* Dropzone */}
      <div 
        onDragEnter={handleDrag} 
        onDragLeave={handleDrag} 
        onDragOver={handleDrag} 
        onDrop={handleDrop}
        className={`relative border-2 border-dashed rounded-3xl p-12 text-center transition ${
          dragActive ? 'border-blue-500 bg-blue-50' : 'border-slate-200 bg-slate-50'
        }`}
      >
        {file ? (
          <div className="flex flex-col items-center">
            <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-2xl flex items-center justify-center mb-4">
              <FileText size={32} />
            </div>
            <p className="font-bold text-lg">{file.name}</p>
            <p className="text-sm text-slate-500">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
            <button onClick={() => setFile(null)} className="mt-4 text-rose-500 font-bold hover:underline">Remove file</button>
          </div>
        ) : (
          <div className="flex flex-col items-center">
            <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center mb-4">
              <Upload size={32} />
            </div>
            <p className="font-bold text-lg">Drag & drop your PDF here</p>
            <p className="text-slate-500 mt-1">or click to browse from your computer</p>
            <input type="file" className="absolute inset-0 opacity-0 cursor-pointer" onChange={(e) => setFile(e.target.files[0])} />
          </div>
        )}
      </div>

      <button className="w-full py-4 bg-slate-900 text-white rounded-2xl font-bold text-lg hover:bg-black transition shadow-xl flex items-center justify-center gap-2">
        <CheckCircle size={20} /> Publish Material
      </button>
    </div>
  );
};

export default UploadSection;
