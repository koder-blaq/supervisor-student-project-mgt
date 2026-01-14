// // components/Pages/Student_DashBoard.jsx
// import { useNavigate } from 'react-router-dom';
// import { NavLink } from 'react-router-dom';
// import { useEffect, useState } from 'react';

// const StudentDashboard = () => {
//   const navigate = useNavigate();
//   const [student, setStudent] = useState(null);

//   useEffect(() => {
//     const fetchStudentInfo = async () => {
//       const token = localStorage.getItem('token');
//       if (!token) return navigate('/login');

//       try {
//         const res = await fetch('http://localhost:5000/api/students/me  ', {
//           headers: {
//             Authorization: `Bearer ${token}`,
//           },
//         });

//         if (!res.ok) throw new Error('Unauthorized');

//         const data = await res.json();
//         setStudent(data);
//       } catch (err) {
//         console.error('Failed to fetch student info:', err);
//         localStorage.clear();
//         navigate('/login');
//       }
//     };

//     fetchStudentInfo();
//   }, [navigate]);

//   if (!student) return null;

//   return ( 
//     <div className="dashboard-layout">
//       <header className="dashboard-topnav">
//         <div className="logo">Student Portal</div>
//         <div className="user-info">
//           <span>👤 {student.fullName}</span>
//           <span>📅 {student.session}</span>
//           <button onClick={() => { localStorage.clear(); navigate('/login'); }} className="logout-btn">Logout</button>
//         </div>
//       </header>

//       <aside className="sidebar">
//         <h2 className="sidebar-title">Student Menu</h2>
//         <nav className="sidebar-nav">
//           <NavLink to="project">📂 My Project</NavLink>
//           <NavLink to="submit">📝 Submit Work</NavLink>
//           <NavLink to="messages">💬 Messages</NavLink>
//           <NavLink to="feedback">📄 Feedback</NavLink>
//           <NavLink to="settings">⚙️ Settings</NavLink>
//           <NavLink to="/login">🚪 Logout</NavLink>
//         </nav>
//       </aside>

//       <main className="dashboard-content">
//         <div className="dashboard-overview">
//           <h2>Welcome Back, {student.fullName}!</h2>
//           <p>Here’s a quick summary of your project and progress.</p>
//           <ul className="overview-list">
//             <li>🎓 Department: {student.department}</li>
//             <li>🧑‍🏫 Supervisor: {student.supervisor?.name || 'Not assigned yet'}</li>
//             <li>📁 Project Title: AI in Education</li>
//             <li>📊 Status: Proposal Approved</li>
//             <li>🕒 Next Deadline: Chapter One - July 30, 2025</li>
//           </ul>
//         </div>
//       </main>
//     </div>
//   );
// };

// export default StudentDashboard;
