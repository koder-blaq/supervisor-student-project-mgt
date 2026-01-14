import React from "react";

const timelineData = [
  {
    id: 1,
    stage: "Project Proposal",
    status: "Completed",
    date: "2025-06-15",
  },
  {
    id: 2,
    stage: "Chapter One",
    status: "Completed",
    date: "2025-06-25",
  },
  {
    id: 3,
    stage: "Chapter Two",
    status: "In Progress",
    date: "2025-07-10",
  },
  {
    id: 4,
    stage: "Chapter Three",
    status: "Pending",
    date: "-",
  },
  {
    id: 5,
    stage: "Final Submission",
    status: "Pending",
    date: "-",
  },
];

const statusColor = {
  "Completed": "bg-green-500",
  "In Progress": "bg-yellow-500",
  "Pending": "bg-gray-400",
};

const ProjectTimeline = () => {
  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h1 className="text-2xl font-bold mb-6">Project Timeline</h1>
      <ol className="relative border-l border-gray-300 ml-4">
        {timelineData.map((item) => (
          <li key={item.id} className="mb-10 ml-4">
            <div
              className={`absolute w-4 h-4 rounded-full -left-2 top-1.5 ${statusColor[item.status]}`}
            ></div>
            <h3 className="text-lg font-semibold">{item.stage}</h3>
            <p className="text-sm text-gray-600">Status: {item.status}</p>
            <p className="text-sm text-gray-500">Date: {item.date}</p>
          </li>
        ))}
      </ol>
    </div>
  );
};

export default ProjectTimeline;
