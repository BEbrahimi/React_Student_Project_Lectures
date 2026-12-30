import { useNavigate } from "react-router-dom";
import {
  BookOpen,
  Plus,
  Clock,
  Layers,
  GraduationCap,
  Trash2,
  ArrowUpRight,
} from "lucide-react";
import { useCourses } from "../../context/CourseContext";

function Courses() {
  const navigate = useNavigate();
  const { courses, deleteCourse } = useCourses();

  const handleDelete = (id, title) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${title}"?`,
    );

    if (confirmed) {
      deleteCourse(id);
    }
  };

  return (
    <div className="space-y-7">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">
            Courses Management
          </h1>
          <p className="text-slate-500 mt-1">
            Create and manage your educational courses and topics.
          </p>
        </div>

        <button
          onClick={() => navigate("/courses/new")}
          className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-xl"
        >
          <Plus size={19} />
          Create New Course
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard
          title="Total Courses"
          value={courses.length}
          icon={<BookOpen size={22} />}
          color="blue"
        />

        <StatCard
          title="Active Courses"
          value={courses.filter((c) => c.status === "Active").length}
          icon={<GraduationCap size={22} />}
          color="green"
        />

        <StatCard
          title="Total Topics"
          value={courses.reduce((sum, c) => sum + c.topics.length, 0)}
          icon={<Layers size={22} />}
          color="purple"
        />

        <StatCard
          title="Draft Courses"
          value={courses.filter((c) => c.status === "Draft").length}
          icon={<Clock size={22} />}
          color="orange"
        />
      </div>

      {courses.length === 0 ? (
        <div className="bg-white border border-dashed border-slate-300 rounded-2xl py-16 px-6 text-center">
          <div className="w-16 h-16 mx-auto rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center">
            <BookOpen size={30} />
          </div>

          <h2 className="text-lg font-bold text-slate-800 mt-5">
            No Courses Found
          </h2>

          <p className="text-slate-500 mt-2">
            Start by creating your first course.
          </p>

          <button
            onClick={() => navigate("/courses/new")}
            className="mt-5 px-5 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700"
          >
            Create Your First Course
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {courses.map((course) => (
            <div
              key={course.id}
              onClick={() => navigate(`/courses/${course.id}`)}
              className="group bg-white border border-slate-200 rounded-2xl p-5 hover:shadow-lg hover:border-blue-200 transition cursor-pointer"
            >
              <div className="flex items-start justify-between">
                <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
                  <BookOpen size={24} />
                </div>

                <span
                  className={`text-xs font-semibold px-3 py-1 rounded-full ${
                    course.status === "Active"
                      ? "bg-green-50 text-green-700"
                      : course.status === "Draft"
                        ? "bg-amber-50 text-amber-700"
                        : "bg-slate-100 text-slate-600"
                  }`}
                >
                  {course.status}
                </span>
              </div>

              <div className="mt-5">
                <p className="text-xs font-medium text-blue-600">
                  {course.code}
                </p>

                <h2 className="text-lg font-bold text-slate-800 mt-1">
                  {course.title}
                </h2>

                <p className="text-sm text-slate-500 mt-2 line-clamp-2 min-h-10">
                  {course.description || "No description available."}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 text-sm text-slate-500 mt-5">
                <span className="flex items-center gap-1">
                  <Layers size={16} />
                  {course.topics.length} Topics
                </span>

                <span className="flex items-center gap-1">
                  <Clock size={16} />
                  {course.duration || "Not specified"}
                </span>
              </div>

              <div className="flex items-center justify-between border-t border-slate-100 mt-5 pt-4">
                <span className="text-sm text-blue-600 font-semibold group-hover:underline">
                  Manage Topics
                </span>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleDelete(course.id, course.title);
                  }}
                  className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg"
                  title="Delete course"
                >
                  <Trash2 size={17} />
                </button>

                <ArrowUpRight
                  size={18}
                  className="text-slate-400 group-hover:text-blue-600"
                />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function StatCard({ title, value, icon, color }) {
  const colors = {
    blue: "bg-blue-50 text-blue-600",
    green: "bg-green-50 text-green-600",
    purple: "bg-purple-50 text-purple-600",
    orange: "bg-orange-50 text-orange-600",
  };

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-5">
      <div className="flex items-center justify-between">
        <p className="text-sm text-slate-500">{title}</p>
        <div className={`p-3 rounded-xl ${colors[color]}`}>{icon}</div>
      </div>
      <h2 className="text-2xl font-bold text-slate-800 mt-4">{value}</h2>
    </div>
  );
}

export default Courses;
