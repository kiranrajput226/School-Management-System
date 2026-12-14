import { useState, useEffect } from "react";
import { Plus, Search, Pencil, Trash2, X } from "lucide-react";

const API_URL = "https://school-management-system-qj34.onrender.com/api/teachers";

function Teachers() {
  const [teachers, setTeachers] = useState([]);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState(null);
  const [loading, setLoading] = useState(false);

  const emptyForm = {
    name: "",
    subject: "",
    email: "",
    phone: "",
    salary: ""
  };

  const [form, setForm] = useState(emptyForm);

  const getHeaders = () => ({
    "Content-Type": "application/json",
    Authorization: `Bearer ${localStorage.getItem("token")}`
  });

  // Fetch Teachers
  const fetchTeachers = async () => {
    try {
      setLoading(true);

      const response = await fetch(API_URL, {
        headers: getHeaders()
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to fetch teachers");
      }

      setTeachers(Array.isArray(data.teachers) ? data.teachers : []);
    } catch (error) {
      console.error("Fetch Teachers Error:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTeachers();
  }, []);

  // Input Change
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  // Add / Update Teacher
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
          salary: Number(form.salary)
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Something went wrong");
      }

      alert(data.message);

      setForm(emptyForm);
      setEditId(null);
      setShowForm(false);

      fetchTeachers();
    } catch (error) {
      alert(error.message);
    }
  };

  // Edit Teacher
  const handleEdit = (teacher) => {
    setForm({
      name: teacher.name || "",
      subject: teacher.subject || "",
      email: teacher.email || "",
      phone: teacher.phone || "",
      salary: teacher.salary ?? ""
    });

    setEditId(teacher._id);
    setShowForm(true);
  };

  // Delete Teacher
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this teacher?")) {
      return;
    }

    try {
      const response = await fetch(`${API_URL}/delete/${id}`, {
        method: "DELETE",
        headers: getHeaders()
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to delete teacher");
      }

      alert(data.message);
      fetchTeachers();
    } catch (error) {
      alert(error.message);
    }
  };

  const filteredTeachers = teachers.filter((teacher) =>
    `${teacher.name} ${teacher.subject} ${teacher.email} ${teacher.phone}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="p-6">

      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">
            Teachers
          </h1>
          <p className="text-gray-500">
            Manage your school teachers
          </p>
        </div>

        <button
          onClick={() => {
            setForm(emptyForm);
            setEditId(null);
            setShowForm(true);
          }}
          className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
        >
          <Plus size={18} />
          Add Teacher
        </button>
      </div>

      <div className="bg-white p-4 rounded-xl shadow-sm">

        <div className="flex items-center border rounded-lg px-3 mb-5">
          <Search size={18} className="text-gray-400" />
          <input
            type="text"
            placeholder="Search teachers..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full p-3 outline-none"
          />
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b bg-gray-50 text-gray-600">
                <th className="p-3">Name</th>
                <th className="p-3">Subject</th>
                <th className="p-3">Email</th>
                <th className="p-3">Phone</th>
                <th className="p-3">Salary</th>
                <th className="p-3">Actions</th>
              </tr>
            </thead>

            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="6" className="text-center p-6">
                    Loading teachers...
                  </td>
                </tr>
              ) : filteredTeachers.length === 0 ? (
                <tr>
                  <td colSpan="6" className="text-center p-6 text-gray-500">
                    No teachers found
                  </td>
                </tr>
              ) : (
                filteredTeachers.map((teacher) => (
                  <tr key={teacher._id} className="border-b hover:bg-gray-50">
                    <td className="p-3">{teacher.name}</td>
                    <td className="p-3">{teacher.subject}</td>
                    <td className="p-3">{teacher.email}</td>
                    <td className="p-3">{teacher.phone}</td>
                    <td className="p-3">₹{teacher.salary}</td>

                    <td className="p-3">
                      <div className="flex gap-3">
                        <button
                          onClick={() => handleEdit(teacher)}
                          className="text-blue-600"
                          title="Edit"
                        >
                          <Pencil size={18} />
                        </button>

                        <button
                          onClick={() => handleDelete(teacher._id)}
                          className="text-red-600"
                          title="Delete"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add / Edit Form */}
      {showForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl p-6 w-full max-w-md">

            <div className="flex justify-between items-center mb-5">
              <h2 className="text-xl font-bold">
                {editId ? "Edit Teacher" : "Add Teacher"}
              </h2>

              <button
                onClick={() => {
                  setShowForm(false);
                  setEditId(null);
                  setForm(emptyForm);
                }}
              >
                <X size={22} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">

              {[
                ["name", "Teacher Name", "text"],
                ["subject", "Subject", "text"],
                ["email", "Email Address", "email"],
                ["phone", "Phone Number", "tel"],
                ["salary", "Salary (₹)", "number"]
              ].map(([name, label, type]) => (
                <div key={name}>
                  <label className="block text-sm font-medium mb-1">
                    {label}
                  </label>

                  <input
                    type={type}
                    name={name}
                    value={form[name]}
                    onChange={handleChange}
                    required
                    min={type === "number" ? "0" : undefined}
                    className="w-full border rounded-lg p-3 outline-none focus:border-blue-500"
                    placeholder={`Enter ${label}`}
                  />
                </div>
              ))}

              <button
                type="submit"
                className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700"
              >
                {editId ? "Update Teacher" : "Save Teacher"}
              </button>

            </form>
          </div>
        </div>
      )}

    </div>
  );
}

export default Teachers;
