
import { useState } from "react";

import {
  Users,
  UserCheck,
  UserX,
  UserPlus,
  Search,
  Plus,
  MoreVertical,
  Pencil,
  Trash2,
  Eye,
  X,
  Mail,
  Phone,
  GraduationCap,
  ChevronLeft,
  ChevronRight,
  Filter,
} from "lucide-react";

// ==========================================
// SAMPLE STUDENT DATA
// ==========================================

const initialStudents = [
  {
    id: 1,
    name: "Ahmad Rahimi",
    email: "ahmad@gmail.com",
    phone: "+91 9876543210",
    course: "React JS",
    status: "Active",
    joined: "2026-12-01",
  },
  {
    id: 2,
    name: "Fatima Mohammadi",
    email: "fatima@gmail.com",
    phone: "+91 9876543211",
    course: "Web Development",
    status: "Active",
    joined: "2026-12-02",
  },
  {
    id: 3,
    name: "Ali Hussaini",
    email: "ali@gmail.com",
    phone: "+91 9876543212",
    course: "JavaScript",
    status: "Inactive",
    joined: "2026-11-20",
  },
  {
    id: 4,
    name: "Zahra Kazemi",
    email: "zahra@gmail.com",
    phone: "+91 9876543213",
    course: "Microsoft Excel",
    status: "Active",
    joined: "2026-12-05",
  },
  {
    id: 5,
    name: "Mohammad Akbari",
    email: "mohammad@gmail.com",
    phone: "+91 9876543214",
    course: "React JS",
    status: "Pending",
    joined: "2026-12-08",
  },
  {
    id: 6,
    name: "Maryam Ahmadi",
    email: "maryam@gmail.com",
    phone: "+91 9876543215",
    course: "Computer Basics",
    status: "Active",
    joined: "2026-12-09",
  },
];

// ==========================================
// STUDENTS COMPONENT
// ==========================================

function Students() {

  const [students, setStudents] = useState(initialStudents);

  const [search, setSearch] = useState("");

  const [statusFilter, setStatusFilter] = useState("All");

  const [modalOpen, setModalOpen] = useState(false);

  const [editingStudent, setEditingStudent] = useState(null);

  const [selectedStudent, setSelectedStudent] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    course: "React JS",
    status: "Active",
  });

  const [currentPage, setCurrentPage] = useState(1);

  const itemsPerPage = 5;

  // ========================================
  // STATISTICS
  // ========================================

  const totalStudents = students.length;

  const activeStudents = students.filter(
    (student) => student.status === "Active"
  ).length;

  const inactiveStudents = students.filter(
    (student) => student.status === "Inactive"
  ).length;

  const pendingStudents = students.filter(
    (student) => student.status === "Pending"
  ).length;

  // ========================================
  // SEARCH AND FILTER
  // ========================================

  const filteredStudents = students.filter((student) => {

    const matchesSearch =
      student.name.toLowerCase().includes(search.toLowerCase()) ||
      student.email.toLowerCase().includes(search.toLowerCase()) ||
      student.course.toLowerCase().includes(search.toLowerCase());

    const matchesStatus =
      statusFilter === "All" ||
      student.status === statusFilter;

    return matchesSearch && matchesStatus;

  });

  const totalPages = Math.ceil(
    filteredStudents.length / itemsPerPage
  );

  const paginatedStudents = filteredStudents.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  // ========================================
  // OPEN ADD MODAL
  // ========================================

  const openAddModal = () => {

    setEditingStudent(null);

    setFormData({
      name: "",
      email: "",
      phone: "",
      course: "React JS",
      status: "Active",
    });

    setModalOpen(true);

  };

  // ========================================
  // OPEN EDIT MODAL
  // ========================================

  const openEditModal = (student) => {

    setEditingStudent(student);

    setFormData({
      name: student.name,
      email: student.email,
      phone: student.phone,
      course: student.course,
      status: student.status,
    });

    setModalOpen(true);

  };

  // ========================================
  // FORM INPUT CHANGE
  // ========================================

  const handleChange = (e) => {

    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

  };

  // ========================================
  // SAVE STUDENT
  // ========================================

  const handleSubmit = (e) => {

    e.preventDefault();

    if (editingStudent) {

      setStudents((prev) =>
        prev.map((student) =>
          student.id === editingStudent.id
            ? { ...student, ...formData }
            : student
        )
      );

    } else {

      const newStudent = {
        id: Date.now(),
        ...formData,
        joined: new Date().toISOString().split("T")[0],
      };

      setStudents((prev) => [newStudent, ...prev]);

    }

    setModalOpen(false);

    setEditingStudent(null);

  };

  // ========================================
  // DELETE STUDENT
  // ========================================

  const handleDelete = (id) => {

    const confirmed = window.confirm(
      "Are you sure you want to delete this student?"
    );

    if (confirmed) {

      setStudents((prev) =>
        prev.filter((student) => student.id !== id)
      );

      setSelectedStudent(null);

    }

  };

  // ========================================
  // STATUS BADGE
  // ========================================

  const StatusBadge = ({ status }) => {

    const styles = {
      Active: "bg-green-50 text-green-700",
      Inactive: "bg-red-50 text-red-700",
      Pending: "bg-amber-50 text-amber-700",
    };

    return (

      <span className={`
        inline-flex items-center
        px-3 py-1 rounded-full
        text-xs font-semibold
        ${styles[status]}
      `}>

        <span className="w-1.5 h-1.5 rounded-full bg-current mr-2" />

        {status}

      </span>

    );

  };

  // ========================================
  // MAIN UI
  // ========================================

  return (

    <div className="space-y-7">

      {/* PAGE HEADER */}

      <div className="
        flex flex-col sm:flex-row
        sm:items-center sm:justify-between
        gap-4
      ">

        <div>

          <h1 className="text-2xl font-bold text-slate-800">
            Students Management
          </h1>

          <p className="text-sm text-slate-500 mt-2">
            Manage and monitor all registered students.
          </p>

        </div>

        <button
          onClick={openAddModal}
          className="
            flex items-center justify-center gap-2
            bg-blue-600 hover:bg-blue-700
            text-white
            px-5 py-3
            rounded-xl
            text-sm font-semibold
            shadow-lg shadow-blue-600/20
            transition-all
          "
        >

          <Plus size={19} />

          Add New Student

        </button>

      </div>

      {/* ================================== */}
      {/* STATISTICS CARDS */}
      {/* ================================== */}

      <div className="
        grid grid-cols-1 sm:grid-cols-2
        xl:grid-cols-4 gap-5
      ">

        {[
          {
            title: "Total Students",
            value: totalStudents,
            icon: Users,
            color: "blue",
            description: "All registered students",
          },
          {
            title: "Active Students",
            value: activeStudents,
            icon: UserCheck,
            color: "green",
            description: "Currently active",
          },
          {
            title: "Inactive Students",
            value: inactiveStudents,
            icon: UserX,
            color: "red",
            description: "Currently inactive",
          },
          {
            title: "Pending Students",
            value: pendingStudents,
            icon: GraduationCap,
            color: "amber",
            description: "Waiting for approval",
          },
        ].map((card) => {

          const Icon = card.icon;

          const colors = {
            blue: "bg-blue-50 text-blue-600",
            green: "bg-green-50 text-green-600",
            red: "bg-red-50 text-red-600",
            amber: "bg-amber-50 text-amber-600",
          };

          return (

            <div
              key={card.title}
              className="
                bg-white
                border border-slate-200
                rounded-2xl p-5
                shadow-sm
              "
            >

              <div className="flex items-center justify-between">

                <p className="text-sm text-slate-500 font-medium">
                  {card.title}
                </p>

                <div className={`
                  w-11 h-11 rounded-xl
                  flex items-center justify-center
                  ${colors[card.color]}
                `}>

                  <Icon size={22} />

                </div>

              </div>

              <h2 className="text-3xl font-bold text-slate-800 mt-4">
                {card.value}
              </h2>

              <p className="text-xs text-slate-400 mt-2">
                {card.description}
              </p>

            </div>

          );

        })}

      </div>

      {/* ================================== */}
      {/* STUDENTS TABLE */}
      {/* ================================== */}

      <div className="
        bg-white
        border border-slate-200
        rounded-2xl
        shadow-sm
        overflow-hidden
      ">

        {/* TABLE HEADER */}

        <div className="
          p-5 md:p-6
          border-b border-slate-100
          flex flex-col lg:flex-row
          lg:items-center lg:justify-between
          gap-4
        ">

          <div>

            <h2 className="text-lg font-bold text-slate-800">
              All Students
            </h2>

            <p className="text-xs text-slate-400 mt-1">
              Manage your student records
            </p>

          </div>

          <div className="flex flex-col sm:flex-row gap-3">

            {/* SEARCH */}

            <div className="
              flex items-center gap-2
              bg-slate-50
              border border-slate-200
              rounded-xl px-4
            ">

              <Search size={18} className="text-slate-400" />

              <input
                type="text"
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setCurrentPage(1);
                }}
                placeholder="Search students..."
                className="
                  bg-transparent
                  outline-none
                  py-3
                  text-sm
                  w-full sm:w-52
                  text-slate-700
                "
              />

            </div>

            {/* FILTER */}

            <div className="
              flex items-center gap-2
              bg-slate-50
              border border-slate-200
              rounded-xl px-3
            ">

              <Filter size={17} className="text-slate-400" />

              <select
                value={statusFilter}
                onChange={(e) => {
                  setStatusFilter(e.target.value);
                  setCurrentPage(1);
                }}
                className="
                  bg-transparent
                  outline-none
                  py-3
                  text-sm
                  text-slate-600
                  cursor-pointer
                "
              >

                <option value="All">All Status</option>
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
                <option value="Pending">Pending</option>

              </select>

            </div>

          </div>

        </div>

        {/* TABLE */}

        <div className="overflow-x-auto">

          <table className="w-full text-left">

            <thead className="bg-slate-50">

              <tr>

                {[
                  "Student",
                  "Contact",
                  "Course",
                  "Joined Date",
                  "Status",
                  "Actions",
                ].map((heading) => (

                  <th
                    key={heading}
                    className="
                      px-6 py-4
                      text-xs font-semibold
                      text-slate-500
                      uppercase tracking-wider
                      whitespace-nowrap
                    "
                  >

                    {heading}

                  </th>

                ))}

              </tr>

            </thead>

            <tbody className="divide-y divide-slate-100">

              {paginatedStudents.map((student) => (

                <tr
                  key={student.id}
                  className="hover:bg-slate-50/80 transition-colors"
                >

                  {/* STUDENT */}

                  <td className="px-6 py-4 whitespace-nowrap">

                    <div className="flex items-center gap-3">

                      <div className="
                        w-10 h-10 rounded-full
                        bg-blue-50 text-blue-700
                        flex items-center justify-center
                        font-bold text-sm
                      ">

                        {student.name
                          .split(" ")
                          .map((word) => word[0])
                          .slice(0, 2)
                          .join("")
                          .toUpperCase()}

                      </div>

                      <div>

                        <p className="text-sm font-semibold text-slate-800">
                          {student.name}
                        </p>

                        <p className="text-xs text-slate-400">
                          ID: #{student.id}
                        </p>

                      </div>

                    </div>

                  </td>

                  {/* CONTACT */}

                  <td className="px-6 py-4 whitespace-nowrap">

                    <p className="text-sm text-slate-700">
                      {student.email}
                    </p>

                    <p className="text-xs text-slate-400 mt-1">
                      {student.phone}
                    </p>

                  </td>

                  {/* COURSE */}

                  <td className="px-6 py-4 whitespace-nowrap">

                    <span className="
                      text-sm text-slate-600
                      bg-slate-100
                      px-3 py-1.5 rounded-lg
                    ">

                      {student.course}

                    </span>

                  </td>

                  {/* JOINED DATE */}

                  <td className="px-6 py-4 whitespace-nowrap">

                    <span className="text-sm text-slate-600">
                      {student.joined}
                    </span>

                  </td>

                  {/* STATUS */}

                  <td className="px-6 py-4 whitespace-nowrap">

                    <StatusBadge status={student.status} />

                  </td>

                  {/* ACTIONS */}

                  <td className="px-6 py-4 whitespace-nowrap">

                    <div className="flex items-center gap-2">

                      <button
                        onClick={() => setSelectedStudent(student)}
                        title="View Student"
                        className="
                          p-2 rounded-lg
                          text-slate-500
                          hover:bg-blue-50 hover:text-blue-600
                        "
                      >

                        <Eye size={17} />

                      </button>

                      <button
                        onClick={() => openEditModal(student)}
                        title="Edit Student"
                        className="
                          p-2 rounded-lg
                          text-slate-500
                          hover:bg-amber-50 hover:text-amber-600
                        "
                      >

                        <Pencil size={17} />

                      </button>

                      <button
                        onClick={() => handleDelete(student.id)}
                        title="Delete Student"
                        className="
                          p-2 rounded-lg
                          text-slate-500
                          hover:bg-red-50 hover:text-red-600
                        "
                      >

                        <Trash2 size={17} />

                      </button>

                    </div>

                  </td>

                </tr>

              ))}

              {/* EMPTY STATE */}

              {paginatedStudents.length === 0 && (

                <tr>

                  <td
                    colSpan="6"
                    className="text-center py-16"
                  >

                    <Users
                      size={40}
                      className="mx-auto text-slate-300 mb-3"
                    />

                    <p className="text-slate-600 font-semibold">
                      No students found
                    </p>

                    <p className="text-sm text-slate-400 mt-1">
                      Try changing your search or filter.
                    </p>

                  </td>

                </tr>

              )}

            </tbody>

          </table>

        </div>

        {/* ================================== */}
        {/* PAGINATION */}
        {/* ================================== */}

        <div className="
          p-5
          border-t border-slate-100
          flex flex-col sm:flex-row
          items-center justify-between
          gap-4
        ">

          <p className="text-sm text-slate-500">

            Showing{" "}

            {filteredStudents.length === 0
              ? 0
              : (currentPage - 1) * itemsPerPage + 1}

            {" "}to{" "}

            {Math.min(
              currentPage * itemsPerPage,
              filteredStudents.length
            )}

            {" "}of {filteredStudents.length} students

          </p>

          <div className="flex items-center gap-2">

            <button
              disabled={currentPage === 1}
              onClick={() => setCurrentPage((p) => p - 1)}
              className="
                p-2 rounded-lg
                border border-slate-200
                disabled:opacity-40
                hover:bg-slate-50
              "
            >

              <ChevronLeft size={19} />

            </button>

            <span className="text-sm text-slate-600 px-3">
              Page {currentPage} of {Math.max(totalPages, 1)}
            </span>

            <button
              disabled={currentPage >= totalPages || totalPages === 0}
              onClick={() => setCurrentPage((p) => p + 1)}
              className="
                p-2 rounded-lg
                border border-slate-200
                disabled:opacity-40
                hover:bg-slate-50
              "
            >

              <ChevronRight size={19} />

            </button>

          </div>

        </div>

      </div>

      {/* ================================== */}
      {/* ADD / EDIT STUDENT MODAL */}
      {/* ================================== */}

      {modalOpen && (

        <div className="
          fixed inset-0 z-100
          bg-slate-950/50
          flex items-center justify-center
          p-4
        ">

          <div className="
            bg-white
            w-full max-w-lg
            rounded-2xl
            shadow-2xl
            overflow-hidden
            max-h-[90vh]
            overflow-y-auto
          ">

            {/* MODAL HEADER */}

            <div className="
              p-6
              border-b border-slate-100
              flex items-center justify-between
            ">

              <div>

                <h2 className="text-xl font-bold text-slate-800">

                  {editingStudent
                    ? "Edit Student"
                    : "Add New Student"}

                </h2>

                <p className="text-xs text-slate-400 mt-1">
                  Enter student information below.
                </p>

              </div>

              <button
                onClick={() => setModalOpen(false)}
                className="p-2 hover:bg-slate-100 rounded-lg"
              >

                <X size={20} />

              </button>

            </div>

            {/* MODAL FORM */}

            <form
              onSubmit={handleSubmit}
              className="p-6 space-y-4"
            >

              <div>

                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Full Name
                </label>

                <input
                  required
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter full name"
                  className="
                    w-full border border-slate-200
                    rounded-xl px-4 py-3
                    text-sm outline-none
                    focus:border-blue-500
                    focus:ring-2 focus:ring-blue-100
                  "
                />

              </div>

              <div>

                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Email Address
                </label>

                <input
                  required
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="example@email.com"
                  className="
                    w-full border border-slate-200
                    rounded-xl px-4 py-3
                    text-sm outline-none
                    focus:border-blue-500
                    focus:ring-2 focus:ring-blue-100
                  "
                />

              </div>

              <div>

                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Phone Number
                </label>

                <input
                  required
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Enter phone number"
                  className="
                    w-full border border-slate-200
                    rounded-xl px-4 py-3
                    text-sm outline-none
                    focus:border-blue-500
                    focus:ring-2 focus:ring-blue-100
                  "
                />

              </div>

              <div>

                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Course
                </label>

                <select
                  name="course"
                  value={formData.course}
                  onChange={handleChange}
                  className="
                    w-full border border-slate-200
                    rounded-xl px-4 py-3
                    text-sm outline-none
                    focus:border-blue-500
                  "
                >

                  <option>React JS</option>
                  <option>Web Development</option>
                  <option>JavaScript</option>
                  <option>Microsoft Excel</option>
                  <option>Computer Basics</option>

                </select>

              </div>

              <div>

                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Status
                </label>

                <select
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                  className="
                    w-full border border-slate-200
                    rounded-xl px-4 py-3
                    text-sm outline-none
                  "
                >

                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                  <option value="Pending">Pending</option>

                </select>

              </div>

              {/* FORM BUTTONS */}

              <div className="flex gap-3 pt-4">

                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="
                    flex-1 py-3
                    border border-slate-200
                    rounded-xl text-sm
                    font-semibold text-slate-600
                    hover:bg-slate-50
                  "
                >

                  Cancel

                </button>

                <button
                  type="submit"
                  className="
                    flex-1 py-3
                    bg-blue-600 hover:bg-blue-700
                    rounded-xl text-sm
                    font-semibold text-white
                  "
                >

                  {editingStudent ? "Save Changes" : "Add Student"}

                </button>

              </div>

            </form>

          </div>

        </div>

      )}

      {/* ================================== */}
      {/* VIEW STUDENT MODAL */}
      {/* ================================== */}

      {selectedStudent && (

        <div className="
          fixed inset-0 z-100
          bg-slate-950/50
          flex items-center justify-center
          p-4
        ">

          <div className="
            bg-white
            w-full max-w-md
            rounded-2xl
            p-6 shadow-2xl
          ">

            <div className="flex items-center justify-between mb-6">

              <h2 className="text-xl font-bold text-slate-800">
                Student Details
              </h2>

              <button
                onClick={() => setSelectedStudent(null)}
                className="p-2 hover:bg-slate-100 rounded-lg"
              >

                <X size={20} />

              </button>

            </div>

            <div className="text-center mb-6">

              <div className="
                w-20 h-20
                mx-auto mb-3
                rounded-full
                bg-blue-100 text-blue-700
                flex items-center justify-center
                text-2xl font-bold
              ">

                {selectedStudent.name
                  .split(" ")
                  .map((word) => word[0])
                  .slice(0, 2)
                  .join("")
                  .toUpperCase()}

              </div>

              <h3 className="text-lg font-bold text-slate-800">
                {selectedStudent.name}
              </h3>

              <StatusBadge status={selectedStudent.status} />

            </div>

            <div className="space-y-4">

              <div className="flex items-center gap-3 text-sm text-slate-600">

                <Mail size={18} className="text-blue-600" />

                {selectedStudent.email}

              </div>

              <div className="flex items-center gap-3 text-sm text-slate-600">

                <Phone size={18} className="text-blue-600" />

                {selectedStudent.phone}

              </div>

              <div className="flex items-center gap-3 text-sm text-slate-600">

                <GraduationCap size={18} className="text-blue-600" />

                {selectedStudent.course}

              </div>

            </div>

            <button
              onClick={() => {
                setSelectedStudent(null);
                openEditModal(selectedStudent);
              }}
              className="
                w-full mt-7
                bg-blue-600 hover:bg-blue-700
                text-white py-3
                rounded-xl font-semibold text-sm
              "
            >

              Edit Student

            </button>

          </div>

        </div>

      )}

    </div>

  );

}

export default Students;
