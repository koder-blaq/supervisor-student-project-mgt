// import SupervisorLogin from "./Components/Pages/SupervisorLoginPage";
// import StudentDashboard from "./Components/Pages/Student_DashBoard";
// import ProjectLayout from "./Components/Pages/Projects/ProjectLayouts";
// import ProjectOverview from "./Components/Pages/Projects/ProjectOverview";
// import ProjectUpload from "./Components/Pages/Projects/ProjectUpload";
// import ProjectFeedback from "./Components/Pages/Projects/ProjectFeedback";
// import ProjectTimeline from "./Components/Pages/Projects/ProjectTimeline";
import Pupils from "./Components/Pages/students_D";
import LandingPage from "./Components/Pages/LandingPage"
import NavBAr from "./Components/Common/NavBar"
import { Route, Routes, BrowserRouter as Router } from "react-router-dom";
import Footer from "./Components/Common/Footer";
import LoginPage from "./Components/Pages/LoginPage";
import Project from "./Components/Pages/Projects/projects";
import SupervisorAuth from "./Components/Pages/SupervisorLoginPage";
import SupervisorDashboard from "./Components/Pages/supervisor_D";
import AdminDashboard from "./Components/Pages/Admin_D";
import AdminLogin from "./Components/Pages/Admin_login";

function App() {
  return (
    <Router>
      <div className="content">
        <NavBAr/>

        <div className="subContent">
          <Routes>
            <Route path='/' exact element={<LandingPage/>}/>
            <Route path='/register' exact element={<LoginPage/>}/>
            <Route path='/Supervisor' exact element={<SupervisorAuth/>}/>
            <Route path= '/students' exact element={<Pupils/>}/>
            <Route path="/projects" element={<Project />} />
            <Route path="/supervisor-dashboard" element={<SupervisorDashboard />} />
            <Route path="/admin/dashboard" element={<AdminDashboard />} />
            <Route path="/admin-login" element={<AdminLogin />} />

          </Routes>

        </div>
        <Footer/>
      </div>
    </Router>
  )
}

export default App
