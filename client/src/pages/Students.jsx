
import { useState, useEffect } from "react";
import { Plus, Search, Pencil, X, Trash2 } from "lucide-react";

const API_URL = "https://school-management-system-qj34.onrender.com/api/students";

function Students() {
  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState(null);
  const [message, setMessage] = useState("");

  const [form, setForm] = useState({
    name: "",
    email: "",
    age: "",
    class: "",
    rollNumber: ""
  });

  const getHeaders = () => ({
    "Content-Type": "application/json",
    Authorization: `Bearer ${localStorage.getItem("token")}`
  });

  // Get Students
  const fetchStudents = async () => {
    try {
      const response = await fetch(API_URL, {
        headers: getHeaders()
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to fetch students");
      }

      setStudents(Array.isArray(data) ? data : data.students || []);
    } catch (error) {
      setMessage(error.message);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  // Add and Update Student
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const url = editId
        ? `${API_URL}/update/${editId}`
        : `${API_URL}/add`;

      const response = await fetch(url, {
        method: editId ? "PUT" : "POST",
        headers: getHeaders(),
        body: JSON.stringify({
          ...form,
          age: Number(form.age),
          rollNumber: Number(form.rollNumber)
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Request failed");
      }

      setMessage(data.message);

      setForm({
        name: "",
        email: "",
        age: "",
        class: "",
        rollNumber: ""
      });

      setEditId(null);
      setShowForm(false);
      fetchStudents();

    } catch (error) {
      setMessage(error.message);
    }
  };

  // Edit Student
  const handleEdit = (student) => {
    setForm({
      name: student.name || "",
      email: student.email || "",
      age: student.age || "",
      class: student.class || "",
      rollNumber: student.rollNumber || ""
    });

    setEditId(student._id);
    setShowForm(true);
  };

  // Delete Student
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this student?"
    );

    if (!confirmDelete) return;

    try {
      const response = await fetch(`${API_URL}/delete/${id}`, {
        method: "DELETE",
        headers: getHeaders()
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Delete failed");
      }

      setStudents((previous) =>
        previous.filter((student) => student._id !== id)
      );

      setMessage(data.message || "Student deleted successfully!");

    } catch (error) {
      setMessage(error.message);
    }
  };

  const filteredStudents = students.filter((student) =>
    `${student.name} ${student.rollNumber} ${student.class}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="p-3 sm:p-6">

      <div className="flex flex-wrap justify-between items-center gap-4 mb-6">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-800">
            Students Management
          </h1>
          <p className="text-gray-500 mt-1">
            Manage all school students
          </p>
        </div>

        <button
          onClick={() => {
            setForm({
              name: "",
              email: "",
              age: "",
              class: "",
              rollNumber: ""
            });
            setEditId(null);
            setShowForm(true);
          }}
          className="bg-blue-600 text-white px-4 py-3 rounded-lg flex items-center gap-2"
        >
          <Plus size={20} /> Add Student
        </button>
      </div>

      {message && (
        <p className="mb-4 text-blue-700">{message}</p>
      )}

      <div className="bg-white rounded-xl shadow-sm p-3 sm:p-5">

        <div className="relative mb-5">
          <Search className="absolute left-3 top-3 text-gray-400" />
          <input
            type="text"
            placeholder="Search student..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full border rounded-lg pl-10 p-3"
          />
        </div>

        <div className="overflow-x-auto w-full">
          <table className="w-full min-w-[750px] text-left">
            <thead className="bg-gray-100">
              <tr>
                <th className="p-3">Name</th>
                <th className="p-3">Roll No.</th>
                <th className="p-3">Age</th>
                <th className="p-3">Class</th>
                <th className="p-3">Email</th>
                <th className="p-3">Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredStudents.map((student) => (
                <tr key={student._id} className="border-b">
                  <td className="p-3">{student.name}</td>
                  <td className="p-3">{student.rollNumber}</td>
                  <td className="p-3">{student.age}</td>
                  <td className="p-3">{student.class}</td>
                  <td className="p-3">{student.email}</td>

                  <td className="p-3">
                    <div className="flex items-center gap-3">

                      <button
                        onClick={() => handleEdit(student)}
                        className="text-blue-600 p-2"
                        title="Edit Student"
                      >
                        <Pencil size={19} />
                      </button>

                      <button
                        onClick={() => handleDelete(student._id)}
                        className="text-red-600 p-2"
                        title="Delete Student"
                      >
                        <Trash2 size={19} />
                      </button>

                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {filteredStudents.length === 0 && (
            <p className="text-center text-gray-500 p-5">
              No students found.
            </p>
          )}
        </div>
      </div>

      {showForm && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl p-5 sm:p-6 w-full max-w-lg max-h-[90vh] overflow-y-auto">

            <div className="flex justify-between mb-5">
              <h2 className="text-xl font-bold">
                {editId ? "Edit Student" : "Add New Student"}
              </h2>

              <button onClick={() => setShowForm(false)}>
                <X />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">

              {[
                ["name", "Student Name", "text"],
                ["email", "Email Address", "email"],
                ["age", "Age", "number"],
                ["class", "Class", "text"],
                ["rollNumber", "Roll Number", "number"]
              ].map(([key, label, type]) => (
                <input
                  key={key}
                  type={type}
                  placeholder={label}
                  required
                  value={form[key]}
                  onChange={(e) =>
                    setForm({ ...form, [key]: e.target.value })
                  }
                  className="w-full border rounded-lg p-3"
                />
              ))}

              <button
                type="submit"
                className="w-full bg-blue-600 text-white p-3 rounded-lg"
              >
                {editId ? "Update Student" : "Save Student"}
              </button>

            </form>
          </div>
        </div>
      )}

    </div>
  );
}

export default Students;


