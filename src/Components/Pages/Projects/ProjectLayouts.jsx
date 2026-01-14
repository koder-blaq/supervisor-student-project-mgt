import { Outlet, NavLink } from "react-router-dom";

const ProjectLayout = () => {
  return (
    <div className="flex">
      {/* Sidebar */}
      <aside className="w-1/4 p-4 bg-gray-100 min-h-screen">
        <h2 className="font-bold text-lg mb-4">Project Section</h2>

        {/* ✅ Place the NavLink list here */}
        <ul className="space-y-2">
          <li>
            <NavLink
              to="/students/project"
              end
              className={({ isActive }) =>
                isActive ? "text-blue-600 font-semibold" : ""
              }
            >
              Overview
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/students/project/upload"
              className={({ isActive }) =>
                isActive ? "text-blue-600 font-semibold" : ""
              }
            >
              Upload Work
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/students/project/feedback"
              className={({ isActive }) =>
                isActive ? "text-blue-600 font-semibold" : ""
              }
            >
              Feedback
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/students/project/timeline"
              className={({ isActive }) =>
                isActive ? "text-blue-600 font-semibold" : ""
              }
            >
              Progress Timeline
            </NavLink>
          </li>
        </ul>
      </aside>

      {/* Main Display Area */}
      <main className="w-3/4 p-6">
        <Outlet />
      </main>
    </div>
  );
};

export default ProjectLayout;
