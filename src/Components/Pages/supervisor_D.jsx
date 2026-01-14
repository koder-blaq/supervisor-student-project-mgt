import { useEffect, useState } from 'react';

const SupervisorDashboard = () => {
  const [supervisor, setSupervisor] = useState(null);
  const [students, setStudents] = useState([]);
  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedSupervisor = JSON.parse(localStorage.getItem('supervisor'));
    if (!storedSupervisor) {
      alert('Unauthorized. Please login.');
      window.location.href = '/supervisor-login';
      return;
    }

    setSupervisor(storedSupervisor);
    loadData(storedSupervisor.id);
  }, []);

  const loadData = async (supervisorId) => {
    try {
      const [studentRes, docRes] = await Promise.all([
        fetch('/students.json'),
        fetch('/documents.json'),
      ]);

      const studentData = await studentRes.json();
      const docData = await docRes.json();

      const myStudents = studentData.students.filter(s => s.supervisorId === supervisorId);
      const myDocs = docData.documents.filter(d =>
        myStudents.some(stu => stu.id === d.studentId)
      );

      setStudents(myStudents);
      setDocuments(myDocs);
    } catch (err) {
      alert('Failed to load dashboard data');
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (docId, status) => {
    const feedback = prompt('Enter feedback for the student:');
    if (feedback === null) return;

    const res = await fetch('/documents.json');
    const docData = await res.json();

    const updated = docData.documents.map(doc =>
      doc.id === docId
        ? { ...doc, status, feedback, reviewedBy: supervisor.id }
        : doc
    );

    // Note: This won't persist without a backend — mock only
    alert(`Document marked as "${status}"`);
    setDocuments(updated);
  };

  if (loading) return <p>Loading dashboard...</p>;

  return (
    <div className="supervisor_dashboard">
      <h2>Welcome, {supervisor.fullName}</h2>
      <h3>Your Students</h3>

      {students.map((stu) => (
        <div key={stu.id} className="student-block">
          <h4>{stu.fullName} ({stu.matric})</h4>
          {documents
            .filter((d) => d.studentId === stu.id)
            .map((doc) => (
              <div key={doc.id} className="doc-block">
                <p>📄 <a href={doc.fileUrl} target="_blank">View Document</a></p>
                <p>Status: <strong>{doc.status}</strong></p>
                <p>Feedback: {doc.feedback || 'None'}</p>
                <div>
                  <button onClick={() => handleStatusChange(doc.id, 'Approved')}>Approve ✅</button>
                  <button onClick={() => handleStatusChange(doc.id, 'Rejected')}>Reject ❌</button>
                  <button onClick={() => handleStatusChange(doc.id, 'Pending')}>Pend ⏳</button>
                </div>
              </div>
            ))}
        </div>
      ))}
    </div>
  );
};

export default SupervisorDashboard;
