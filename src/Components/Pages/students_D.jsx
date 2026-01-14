import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
const Pupils = () => {
    const navigate = useNavigate();
    const [profile, setProfile] = useState(null);
    const [project, setProject] = useState(null);
    const [submissions, setSubmissions] = useState([]);
    const [feedback, setFeedback] = useState(null);
    const [selectedSection, setSelectedSection] = useState
    
    ("overview"); // NEW

    useEffect(() => {
        const student = JSON.parse(localStorage.getItem('student'));
        if (student) {
            setProfile(student.dashboard.profile);
            setProject(student.dashboard.project);
            setSubmissions(student.dashboard.submissions);
            setFeedback(student.dashboard.feedback);
        } else {
            navigate('/login');
        }
    }, []);

    if (!profile || !project) return <div className="loading">Loading...</div>;

    // Renderers for sections
    const renderOverview = () => (
        <>
        <section className="welcome">
            <h1>Welcome back, {profile.name}</h1>
            <p>Here's your academic progress overview.</p>

            <div className="overview-cards">
                <div className="card"><h4>Department</h4><p>{profile.department}</p><small>{profile.faculty}</small></div>
                <div className="card"><h4>Level</h4><p>{profile.level}</p><small>{profile.year}</small></div>
                <div className="card"><h4>Session</h4><p>{profile.session}</p><small>Academic Year</small></div>
                <div className="card status"><h4>Project Status</h4><p className="in-progress">{project.status}</p><small>{project.completion}% Complete</small></div>
            </div>
        </section>
        </>
    );

    const renderProjectDetails = () => (
        <section className="project-details">
            <h2>Current Project</h2>
            <p>Your final year project details</p>
            <div className="project-info">
                <div>
                    <strong>Project Title</strong>
                    <p>{project.title}</p>
                </div>
                <div>
                    <strong>Assigned Supervisor</strong>
                    <p>{project.supervisor}</p>
                </div>
                <div>
                    <strong>Project Deadline</strong>
                    <p>{project.deadline}</p>
                    <small className="remaining">{project.daysLeft} days left</small>
                </div>
            </div>
        </section>
    );

    const renderSubmissions = () => (
        <section className="submitted-works">
            <h3>Submitted Works</h3>
            <table>
                <thead>
                    <tr>
                        <th>Title</th>
                        <th>Upload Date</th>
                        <th>Status</th>
                        <th>File Info</th>
                        <th>Feedback</th>
                    </tr>
                </thead>
                <tbody>
                    {submissions.map((item, i) => (
                        <tr key={i}>
                            <td>{item.title}</td>
                            <td>{item.uploadDate}</td>
                            <td className={item.status.toLowerCase().replace(/\s/g, '-')}>{item.status}</td>
                            <td>{item.file}</td>
                            <td>{item.feedback || '-'}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </section>
    );

    const renderFeedback = () => (
        <section className="feedback">
            <h3>Latest Feedback</h3>
            <p><strong>{feedback.supervisor}</strong></p>
            <blockquote>{feedback.comment}</blockquote>
            <small>{feedback.date}</small>
        </section>
    );

    return (
        <div className="dashboard">
            <aside className="sidebar">
                <h2>Student Portal</h2>
                <nav>
                    <ul>
                        <li onClick={() => setSelectedSection("overview")}>Dashboard</li>
                         <li onClick={() => navigate("/projects")}>My Project</li>
                        <li onClick={() => setSelectedSection("submission")}>Submit Work</li>
                        <li onClick={() => setSelectedSection("messages")}>Messages</li>
                        <li onClick={() => setSelectedSection("feedback")}>Feedback</li>
                        <li onClick={() => setSelectedSection("settings")}>Settings</li>
                        <li className="logout" onClick={() => navigate("/register")}>Logout</li>
                    </ul>
                </nav>
            </aside>

            <main className="main-content">
                <header className="header">
                    <p>Session: {profile.session}</p>
                    <div className="profile">
                        <img src="/profile.jpg" alt={profile.name} />
                        <span>{profile.name}</span>
                    </div>
                </header>

                {/* Conditional Rendering */}
                {selectedSection === "overview" && (
                    <>
                        {renderOverview()}
                        {renderProjectDetails()}
                    </>
                )}
                {selectedSection === "submission" && renderSubmissions()}
                {selectedSection === "feedback" && renderFeedback()}
                {selectedSection === "messages" && <section><h2>Messages</h2><p>No new messages yet.</p></section>}
                {selectedSection === "settings" && <section><h2>Settings</h2><p>Settings page coming soon.</p></section>}
            </main>
        </div>
    );
};

export default Pupils;
