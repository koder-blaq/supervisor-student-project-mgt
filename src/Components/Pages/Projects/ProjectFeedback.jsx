import React from "react";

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

const ProjectFeedback = () => {
  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h1 className="text-2xl font-bold mb-4">Supervisor Feedback</h1>

      {feedbackData.length === 0 ? (
        <p className="text-gray-600">No feedback available yet.</p>
      ) : (
        <div className="space-y-4">
          {feedbackData.map((item) => (
            <div key={item.id} className="border border-gray-200 rounded p-4 shadow-sm">
              <div className="flex justify-between items-center mb-2">
                <div>
                  <h2 className="text-lg font-semibold">{item.file}</h2>
                  <p className="text-sm text-gray-500">Stage: {item.stage}</p>
                </div>
                <span
                  className={`px-3 py-1 text-sm rounded-full ${
                    item.status === "Approved"
                      ? "bg-green-100 text-green-800"
                      : item.status === "Pending Review"
                      ? "bg-yellow-100 text-yellow-800"
                      : "bg-blue-100 text-blue-800"
                  }`}
                >
                  {item.status}
                </span>
              </div>

              <p className="text-gray-700">
                <strong>Comment:</strong>{" "}
                {item.supervisorComment ? item.supervisorComment : "Awaiting review..."}
              </p>
              <p className="text-sm text-gray-500 mt-1">Reviewed on: {item.date}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ProjectFeedback;
