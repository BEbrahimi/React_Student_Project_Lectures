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
  const { courses, deleteCourses } = useCourses();

  const handelDelete = (id, title) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${title}"?`,
    );
    if (confirmed) {
      deleteCourses(id);
    }
  };

  return (
    <div className="space-y-7">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <h1 className="text-2xl font-bold text-slate-800">
          Courses Management
        </h1>
        <p className="text-slate-500 mt-1">
          Create and manage your educational courses and topics.
        </p>
      </div>

      <button 
        onClick={()=> navigate("/courses/new")}
          className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-xl"
        >
        <Plus size={19} />
        Add New Course
      </button>
    </div>
  );
}
