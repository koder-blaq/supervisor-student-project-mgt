import React, { useState } from "react";

const ProjectUpload = () => {
  const [selectedFile, setSelectedFile] = useState(null);
  const [stage, setStage] = useState("");
  const [remarks, setRemarks] = useState("");
  const [message, setMessage] = useState("");

  const handleFileChange = (e) => {
    setSelectedFile(e.target.files[0]);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!selectedFile || !stage) {
      setMessage("Please select a file and stage.");
      return;
    }

    // Simulate upload
    setMessage("Uploading...");
    setTimeout(() => {
      setMessage(`✅ File '${selectedFile.name}' uploaded successfully for stage: ${stage}.`);
      setSelectedFile(null);
      setStage("");
      setRemarks("");
    }, 1500);
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h1 className="text-2xl font-bold mb-4">Upload Project Document</h1>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-gray-700 font-medium mb-1">Select File</label>
          <input
            type="file"
            accept=".pdf,.doc,.docx"
            onChange={handleFileChange}
            className="block w-full p-2 border border-gray-300 rounded"
          />
        </div>

        <div>
          <label className="block text-gray-700 font-medium mb-1">Project Stage</label>
          <select
            value={stage}
            onChange={(e) => setStage(e.target.value)}
            className="block w-full p-2 border border-gray-300 rounded"
          >
            <option value="">-- Select Stage --</option>
            <option value="Proposal">Proposal</option>
            <option value="Chapter One">Chapter One</option>
            <option value="Chapter Two">Chapter Two</option>
            <option value="Chapter Three">Chapter Three</option>
            <option value="Final Report">Final Report</option>
          </select>
        </div>

        <div>
          <label className="block text-gray-700 font-medium mb-1">Remarks (optional)</label>
          <textarea
            value={remarks}
            onChange={(e) => setRemarks(e.target.value)}
            className="block w-full p-2 border border-gray-300 rounded"
            rows="3"
            placeholder="e.g. This is a draft version of chapter one..."
          />
        </div>

        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Upload
        </button>
      </form>

      {message && <p className="mt-4 text-green-600 font-medium">{message}</p>}
    </div>
  );
};

export default ProjectUpload;
