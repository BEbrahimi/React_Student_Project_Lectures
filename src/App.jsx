
import { Navigate, Route, Routes } from "react-router-dom";
import DashboardLayout from "./components/layout/DashboardLayout";

import Students from "./pages/Students/Students";
import Dashboard from "./pages/Dashboard"

function PlaceholderPage({title}){
  return(
    <div className="rounded-2xl border border-slate-200 bg-white p-8">
      <h1 className="text-2xl font-bold text-slate-800">
        {title}
      </h1>
      <p className="mt-2 text-slate-500">
        This page will be developed soon.
      </p>
    </div>
  )
}


function App() {
  
  return (
    <Routes>
      <Route element={<DashboardLayout />}>
        <Route index element={<Navigate to="/dashboard" replace />} />

        <Route
          path="dashboard"
          element={<Dashboard title="Dashboard" />}
        />

        <Route path="students" element={<Students />} />

        <Route
          path="teachers"
          element={<PlaceholderPage title="Teachers Management" />}
        />

        <Route
          path="courses"
          element={<PlaceholderPage title="Courses Management" />}
        />

        <Route
          path="users"
          element={<PlaceholderPage title="All Users" />}
        />

        <Route
          path="users/blocked"
          element={<PlaceholderPage title="Blocked Users" />}
        />

        <Route
          path="enrollments"
          element={<PlaceholderPage title="Enrollments" />}
        />

        <Route
          path="payments"
          element={<PlaceholderPage title="Payments" />}
        />

        <Route
          path="exams"
          element={<PlaceholderPage title="Exams" />}
        />

        <Route
          path="attendance"
          element={<PlaceholderPage title="Attendance" />}
        />

        <Route
          path="reports"
          element={<PlaceholderPage title="Reports" />}
        />

        <Route
          path="settings"
          element={<PlaceholderPage title="Settings" />}
        />

        <Route
          path="*"
          element={<Navigate to="/dashboard" replace />}
        />
      </Route>
    </Routes>
  )
}

export default App
