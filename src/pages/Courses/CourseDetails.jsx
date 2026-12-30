
import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Plus,
  BookOpen,
  Layers,
  Pencil,
  Trash2,
  X,
  Save,
  Clock,
} from "lucide-react";
import { useCourses } from "../../context/CourseContext";

function CourseDetails() {
  const { courseId } = useParams();
  const navigate = useNavigate();

  const {
    getCourse,
    addTopic,
    updateTopic,
    deleteTopic,
  } = useCourses();

  const course = getCourse(courseId);

  const [modalOpen, setModalOpen] = useState(false);
  const [editingTopic, setEditingTopic] = useState(null);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  if (!course) {
    return (
      <div className="bg-white rounded-2xl p-10 text-center">
        <h2 className="text-xl font-bold text-slate-800">
          Course Not Found
        </h2>
        <button
          onClick={() => navigate("/courses")}
          className="mt-4 text-blue-600 font-semibold"
        >
          Back to Courses
        </button>
      </div>
    );
  }

  const openAddModal = () => {
    setEditingTopic(null);
    setTitle("");
    setDescription("");
    setModalOpen(true);
  };

  const openEditModal = (topic) => {
    setEditingTopic(topic);
    setTitle(topic.title);
    setDescription(topic.description || "");
    setModalOpen(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title.trim()) return;

    if (editingTopic) {
      updateTopic(course.id, editingTopic.id, {
        title: title.trim(),
        description: description.trim(),
      });
    } else {
      addTopic(course.id, title.trim(), description.trim());
    }

    setModalOpen(false);
    setEditingTopic(null);
    setTitle("");
    setDescription("");
  };

  const handleDelete = (topic) => {
    if (window.confirm(`Delete "${topic.title}"?`)) {
      deleteTopic(course.id, topic.id);
    }
  };

  return (
    <div className="space-y-6">
      <button
        onClick={() => navigate("/courses")}
        className="flex items-center gap-2 text-slate-500 hover:text-blue-600"
      >
        <ArrowLeft size={18} />
        Back to Courses
      </button>

      {/* Course Header */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 md:p-8">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-5">
          <div className="flex items-start gap-4">
            <div className="w-14 h-14 shrink-0 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center">
              <BookOpen size={28} />
            </div>

            <div>
              <span className="text-sm font-medium text-blue-600">
                {course.code}
              </span>

              <h1 className="text-2xl font-bold text-slate-800 mt-1">
                {course.title}
              </h1>

              <p className="text-slate-500 mt-2 max-w-2xl">
                {course.description || "No course description."}
              </p>
            </div>
          </div>

          <span className="px-3 py-1 rounded-full bg-green-50 text-green-700 text-sm font-semibold">
            {course.status}
          </span>
        </div>

        <div className="flex flex-wrap gap-5 border-t border-slate-100 mt-6 pt-5 text-sm text-slate-500">
          <span className="flex items-center gap-2">
            <Layers size={17} />
            {course.topics.length} Topics
          </span>

          <span className="flex items-center gap-2">
            <Clock size={17} />
            {course.duration || "Duration not specified"}
          </span>

          <span>{course.level}</span>
          <span>{course.category}</span>
        </div>
      </div>

      {/* Topics Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-800">
            Course Topics
          </h2>
          <p className="text-sm text-slate-500 mt-1">
            Manage the learning topics of this course.
          </p>
        </div>

        <button
          onClick={openAddModal}
          className="flex items-center justify-center gap-2 px-5 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700"
        >
          <Plus size={19} />
          Add New Topic
        </button>
      </div>

      {/* Topics List */}
      {course.topics.length === 0 ? (
        <div className="bg-white border border-dashed border-slate-300 rounded-2xl py-14 text-center">
          <Layers size={35} className="mx-auto text-slate-400" />

          <h3 className="font-bold text-slate-800 mt-4">
            No Topics Added Yet
          </h3>

          <p className="text-sm text-slate-500 mt-2">
            Start adding topics to this course.
          </p>

          <button
            onClick={openAddModal}
            className="mt-5 px-5 py-3 bg-blue-600 text-white rounded-xl"
          >
            Add First Topic
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          {course.topics.map((topic, index) => (
            <div
              key={topic.id}
              className="bg-white border border-slate-200 rounded-2xl p-5 flex items-start gap-4"
            >
              <div className="w-10 h-10 shrink-0 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold">
                {index + 1}
              </div>

              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-slate-800">
                  {topic.title}
                </h3>

                {topic.description && (
                  <p className="text-sm text-slate-500 mt-2">
                    {topic.description}
                  </p>
                )}
              </div>

              <div className="flex items-center gap-1">
                <button
                  onClick={() => openEditModal(topic)}
                  className="p-2 rounded-lg text-slate-400 hover:text-blue-600 hover:bg-blue-50"
                  title="Edit topic"
                >
                  <Pencil size={17} />
                </button>

                <button
                  onClick={() => handleDelete(topic)}
                  className="p-2 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50"
                  title="Delete topic"
                >
                  <Trash2 size={17} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add / Edit Topic Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-lg rounded-2xl shadow-xl p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-xl font-bold text-slate-800">
                  {editingTopic ? "Edit Topic" : "Add New Topic"}
                </h2>
                <p className="text-sm text-slate-500 mt-1">
                  Course: {course.title}
                </p>
              </div>

              <button
                onClick={() => setModalOpen(false)}
                className="p-2 rounded-lg hover:bg-slate-100 text-slate-500"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-sm font-medium mb-2">
                  Topic Title *
                </label>

                <input
                  required
                  autoFocus
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. What is React?"
                  className="w-full border border-slate-200 rounded-xl px-4 py-3 outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Topic Description
                </label>

                <textarea
                  rows={4}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Write a short description..."
                  className="w-full border border-slate-200 rounded-xl px-4 py-3 outline-none focus:border-blue-500 resize-none"
                />
              </div>

              <div className="flex justify-end gap-3 pt-3">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-5 py-3 border border-slate-200 rounded-xl text-slate-600"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="flex items-center gap-2 px-5 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl"
                >
                  <Save size={17} />
                  {editingTopic ? "Save Changes" : "Add Topic"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default CourseDetails;