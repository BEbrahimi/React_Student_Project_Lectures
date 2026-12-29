import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, BookOpen, Save } from "lucide-react";
import { useCourses } from "../../context/CourseContext";

function CreateCourse() {
  const navigate = useNavigate();
  const { addCourse } = useCourses();

  const [formData, setFormData] = useState({
    title: "",
    code: "",
    category: "",
    level: "Beginner",
    duration: "",
    description: "",
    status: "Active",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const newCourse = addCourse(formData);

    // بعد از ایجاد کورس، مستقیماً به صفحه موضوعات آن برو
    navigate(`/courses/${newCourse.id}`);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <button
        onClick={() => navigate("/courses")}
        className="flex items-center gap-2 text-slate-500 hover:text-blue-600"
      >
        <ArrowLeft size={18} />
        Back to Courses
      </button>

      <div>
        <h1 className="text-2xl font-bold text-slate-800">Create New Course</h1>
        <p className="text-slate-500 mt-1">
          Add course information to your educational platform.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="bg-white border border-slate-200 rounded-2xl p-6 md:p-8 space-y-6"
      >
        <div className="flex items-center gap-3 pb-5 border-b border-slate-100">
          <div className="p-3 rounded-xl bg-blue-50 text-blue-600">
            <BookOpen size={24} />
          </div>
          <div>
            <h2 className="font-semibold text-slate-800">Course Information</h2>
            <p className="text-sm text-slate-500">
              Enter the basic details of your course.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label className="block text-sm font-medium mb-2">
              Course Name *
            </label>
            <input
              required
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="e.g. React JS"
              className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">
              Course Code *
            </label>
            <input
              required
              name="code"
              value={formData.code}
              onChange={handleChange}
              placeholder="e.g. CRS-001"
              className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Category *</label>
            <input
              required
              name="category"
              value={formData.category}
              onChange={handleChange}
              placeholder="e.g. Web Development"
              className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">
              Course Level
            </label>
            <select
              name="level"
              value={formData.level}
              onChange={handleChange}
              className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-blue-500 bg-white"
            >
              <option>Beginner</option>
              <option>Intermediate</option>
              <option>Advanced</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Duration</label>
            <input
              name="duration"
              value={formData.duration}
              onChange={handleChange}
              placeholder="e.g. 45 Hours"
              className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Status</label>
            <select
              name="status"
              value={formData.status}
              onChange={handleChange}
              className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-blue-500 bg-white"
            >
              <option>Active</option>
              <option>Draft</option>
              <option>Inactive</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">
            Course Description
          </label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            rows={4}
            placeholder="Write a short description about this course..."
            className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-blue-500 resize-none"
          />
        </div>

        <div className="flex justify-end gap-3 pt-5 border-t border-slate-100">
          <button
            type="button"
            onClick={() => navigate("/courses")}
            className="px-5 py-3 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50"
          >
            Cancel
          </button>

          <button
            type="submit"
            className="flex items-center gap-2 px-5 py-3 rounded-xl bg-blue-600 text-white hover:bg-blue-700"
          >
            <Save size={18} />
            Create Course
          </button>
        </div>
      </form>
    </div>
  );
}

export default CreateCourse;
