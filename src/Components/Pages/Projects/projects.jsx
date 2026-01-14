import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const feedbackData = [
  {
    id: 1,
    stage: "Proposal",
    file: "Proposal_Document.pdf",
    status: "Reviewed",
    supervisorComment: "Well structured. Please clarify the problem statement.",
    date: "2025-07-20",
  },
  {
    id: 2,
    stage: "Chapter One",
    file: "Chapter1.docx",
    status: "Pending Review",
    supervisorComment: "",
    date: "2025-07-25",
  },
  {
    id: 3,
    stage: "Chapter Two",
    file: "Chapter2_Final.pdf",
    status: "Approved",
    supervisorComment: "Excellent work. Ready to move to next chapter.",
    date: "2025-07-27",
  },
];

const timelineData = [
  { id: 1, stage: "Project Proposal", status: "Completed", date: "2025-06-15" },
  { id: 2, stage: "Chapter One", status: "Completed", date: "2025-06-25" },
  { id: 3, stage: "Chapter Two", status: "In Progress", date: "2025-07-10" },
  { id: 4, stage: "Chapter Three", status: "Pending", date: "-" },
  { id: 5, stage: "Final Submission", status: "Pending", date: "-" },
];

const statusColor = {
  Completed: "bg-green-500",
  "In Progress": "bg-yellow-500",
  Pending: "bg-gray-400",
};

const Project = () => {
  const [activeTab, setActiveTab] = useState("overview");
  const [selectedFile, setSelectedFile] = useState(null);
  const [stage, setStage] = useState("");
  const [remarks, setRemarks] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();


  const handleFileChange = (e) => {
    setSelectedFile(e.target.files[0]);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!selectedFile || !stage) {
      setMessage("Please select a file and stage.");
      return;
    }
    setMessage("Uploading...");
    setTimeout(() => {
      setMessage(`✅ File '${selectedFile.name}' uploaded successfully for stage: ${stage}.`);
      setSelectedFile(null);
      setStage("");
      setRemarks("");
    }, 1500);
  };

  const project = {
    title: "Design and Implementation of a Supervisor-Student Project Management System",
    studentName: "Ridwan Mudashiru",
    supervisor: "Dr. (Mrs) Ayodele Esther",
    description: "This project aims to streamline project supervision between students and academic supervisors by creating a centralized web-based platform for task updates, progress tracking, file uploads, and real-time feedback.",
    status: "In Progress",
    currentStage: "Documentation",
    progress: 60,
  };

  return (
    <div className="project-wrapper">
      <div className="tab-nav">
        {["overview", "upload", "feedback", "timeline"].map((tab) => (
          <button
            key={tab}
            className={`tab-button ${activeTab === tab ? "active" : ""}`}
            onClick={() => setActiveTab(tab)}
          >
            {tab.charAt(0).toUpperCase() + tab.slice(1).replace("upload", "Upload Work")}
          </button>
        ))}

      </div>
        <button
          onClick={() => navigate("/students")}
          className="back-button"
        >
          ← Back to Dashboard
        </button>


      {activeTab === "overview" && (
        <div className="tab-content">
          <h1>Project Overview</h1>
          <p className="description">Welcome to your project dashboard. Here's your summary:</p>
          <div className="details">
            <p><strong>Project Title:</strong> {project.title}</p>
            <p><strong>Supervisor:</strong> {project.supervisor}</p>
            <p><strong>Status:</strong> {project.status}</p>
            <p><strong>Current Stage:</strong> {project.currentStage}</p>
            <p><strong>Description:</strong> {project.description}</p>
            <div className="progress-bar-bg">
              <div className="progress-bar-fill" style={{ width: `${project.progress}%` }}></div>
            </div>
            <p className="progress-label">{project.progress}% completed</p>
          </div>
        </div>
      )}

      {activeTab === "upload" && (
        <div className="tab-content">
          <h2>Upload Project Document</h2>
          <form onSubmit={handleSubmit} className="upload-form">
            <div className="form-group">
              <label>Select File:</label>
              <input type="file" onChange={handleFileChange} />
            </div>
            <div className="form-group">
              <label>Project Stage:</label>
              <select value={stage} onChange={(e) => setStage(e.target.value)}>
                <option value="">-- Select Stage --</option>
                <option>Proposal</option>
                <option>Chapter One</option>
                <option>Chapter Two</option>
                <option>Chapter Three</option>
                <option>Final Report</option>
              </select>
            </div>
            <div className="form-group">
              <label>Remarks (optional):</label>
              <textarea
                value={remarks}
                onChange={(e) => setRemarks(e.target.value)}
                rows={3}
                placeholder="e.g. This is a draft version of chapter one..."
              ></textarea>
            </div>
            <button type="submit" className="submit-button">Upload</button>
            {message && <p className="success-message">{message}</p>}
          </form>
        </div>
      )}

      {activeTab === "feedback" && (
        <div className="tab-content">
          <h2>Supervisor Feedback</h2>
          {feedbackData.length === 0 ? (
            <p className="empty">No feedback available yet.</p>
          ) : (
            feedbackData.map((item) => (
              <div key={item.id} className="feedback-box">
                <div className="feedback-header">
                  <div>
                    <p className="file-name">{item.file}</p>
                    <p className="stage">Stage: {item.stage}</p>
                  </div>
                  <span className="status-badge">{item.status}</span>
                </div>
                <p><strong>Comment:</strong> {item.supervisorComment || "Awaiting review..."}</p>
                <p className="review-date">Reviewed on: {item.date}</p>
              </div>
            ))
          )}
        </div>
      )}

      {activeTab === "timeline" && (
        <div className="tab-content">
          <h2>Project Timeline</h2>
          <ol className="timeline-list">
            {timelineData.map((item) => (
              <li key={item.id} className="timeline-item">
                <div className={`timeline-dot ${statusColor[item.status]}`}></div>
                <h3>{item.stage}</h3>
                <p>Status: {item.status}</p>
                <p>Date: {item.date}</p>
              </li>
            ))}
          </ol>
        </div>
      )}
    </div>
  );
};

export default Project;
