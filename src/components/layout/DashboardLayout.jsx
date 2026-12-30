import { useLocation, useNavigate, Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";

const pagePaths = {
  Dashboard: "/dashboard",
  Student: "/students",
  Teachers: "/teachers",
  Courses: "/courses",
  "All Users": "/users",
  "Block Users": "/users/blocked",
  Enrollments: "/enrollments",
  Payments: "/payments",
  Exams: "/exams",
  Attendance: "/attendance",
  Reports: "/reports",
  Settings: "/settings",
};

const pathPages = Object.fromEntries(
  Object.entries(pagePaths).map(([page, path]) => [path, page]),
);

function DashboardLayout({ children }) {
  const navigate = useNavigate();
  const location = useLocation();

  const activePage =
  pathPages[location.pathname] ||
  (location.pathname.startsWith("/courses/") ? "Courses" :
  location.pathname.startsWith("/users/") ? "All Users" :
  "Dashboard");

  const handlePageChange = (page) => {
    const path = pagePaths[page];

    if (path) {
      navigate(path);
    }
  };
  return (
    <div className="min-h-screen bg-slate-50">
      <Sidebar
        activePage={activePage}
        setActivePage={handlePageChange}
        isOpen={true}
        onClose={() => {}}
      />

      <main className="min-h-screen lg:ml-64 p-5 md:p-8">
        <Outlet />
      </main>
    </div>
  );
}

export default DashboardLayout;
