
import { Navigate, Route, Routes } from "react-router-dom";

import DashboardLayout from "./components/layout/DashboardLayout";

import Courses from "./pages/Courses/Courses";
import CreateCourse from "./pages/Courses/CreateCourse";
import CourseDetails from "./pages/Courses/CourseDetails";
import Dashboard from "./pages/Dashboard";

import Students from "./pages/Students/Students";
import Teacher from "./pages/Teachers/Teachers";


import { CourseProvider } from "./context/CourseContext";

function PlaceholderPage({ title }) {
  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-8">
      <h1 className="text-2xl font-bold text-slate-800">
        {title}
      </h1>
      <p className="text-slate-500 mt-2">
        This section will be developed soon.
      </p>
    </div>
  );
}

function App() {
  return (
    <CourseProvider>
      <Routes>
        <Route element={<DashboardLayout />}>
          <Route
            index
            element={<Navigate to="/dashboard" replace />}
          />

          <Route
            path="dashboard"
            element={<Dashboard title="Dashboard" />}
          />
          <Route path="students" element={<Students />} />
          <Route path="courses" element={<Courses />} />
          <Route path="courses/new" element={<CreateCourse />} />
          <Route path="courses/:courseId" element={<CourseDetails />} />
          <Route path="teachers" element={<Teacher title="Teachers" />} />
          <Route path="users" element={<PlaceholderPage title="All Users" />} />
          <Route path="users/blocked" element={<PlaceholderPage title="Blocked Users" />} />
          <Route path="enrollments" element={<PlaceholderPage title="Enrollments" />} />
          <Route path="payments" element={<PlaceholderPage title="Payments" />} />
          <Route path="exams" element={<PlaceholderPage title="Exams" />} />
          <Route path="attendance" element={<PlaceholderPage title="Attendance" />} />
          <Route path="reports" element={<PlaceholderPage title="Reports" />} />
          <Route path="settings" element={<PlaceholderPage title="Settings" />} />

          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Route>
      </Routes>
    </CourseProvider>
  );
}

export default App;
