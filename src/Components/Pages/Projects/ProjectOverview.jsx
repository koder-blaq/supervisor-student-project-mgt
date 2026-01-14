import React from "react";

const ProjectOverview = () => {
  // Simulated data (you can replace with fetched data later)
  const project = {
    title: "Design and Implementation of a Supervisor-Student Project Management System",
    studentName: "Ridwan Mudashiru",
    supervisor: "Dr. (Mrs) Ayodele Esther",
    description: "This project aims to streamline project supervision between students and academic supervisors by creating a centralized web-based platform for task updates, progress tracking, file uploads, and real-time feedback.",
    status: "In Progress",
    currentStage: "Documentation",
    progress: 60, // percent
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h1 className="text-2xl font-bold mb-2">Project Overview</h1>
      <p className="text-sm text-gray-600 mb-6">Welcome to your project dashboard. Here's your project summary:</p>

      <div className="mb-4">
        <h2 className="text-lg font-semibold text-gray-800">Project Title:</h2>
        <p className="text-gray-700">{project.title}</p>
      </div>

      <div className="mb-4">
        <h2 className="text-lg font-semibold text-gray-800">Supervisor:</h2>
        <p className="text-gray-700">{project.supervisor}</p>
      </div>

      <div className="mb-4">
        <h2 className="text-lg font-semibold text-gray-800">Status:</h2>
        <p className="text-yellow-700">{project.status}</p>
      </div>

      <div className="mb-4">
        <h2 className="text-lg font-semibold text-gray-800">Current Stage:</h2>
        <p className="text-blue-700">{project.currentStage}</p>
      </div>

      <div className="mb-6">
        <h2 className="text-lg font-semibold text-gray-800">Description:</h2>
        <p className="text-gray-700">{project.description}</p>
      </div>

      <div>
        <h2 className="text-lg font-semibold text-gray-800 mb-2">Progress:</h2>
        <div className="w-full bg-gray-200 rounded-full h-4">
          <div
            className="bg-green-500 h-4 rounded-full transition-all duration-500"
            style={{ width: `${project.progress}%` }}
          ></div>
        </div>
        <p className="text-sm text-gray-600 mt-1">{project.progress}% completed</p>
      </div>
    </div>
  );
};

export default ProjectOverview;
