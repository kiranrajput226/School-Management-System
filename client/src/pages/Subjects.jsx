
import { useState, useEffect } from "react";
import { Plus, Search, Pencil, Trash2, X } from "lucide-react";

function Subjects() {
  const [subjects, setSubjects] = useState([]);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState(null);

  const [form, setForm] = useState({
    subjectName: "",
    subjectCode: "",
    class: "",
    teacherName: ""
  });

  const API_URL = "https://school-management-system-qj34.onrender.com/api/subjects";

  const getHeaders = () => ({
    "Content-Type": "application/json",
    Authorization: `Bearer ${localStorage.getItem("token")}`
  });

  const fetchSubjects = async () => {
    try {
      const response = await fetch(API_URL, {
        headers: getHeaders()
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to fetch subjects");
      }

      setSubjects(Array.isArray(data) ? data : data.subjects || []);
    } catch (error) {
      console.log(error.message);
    }
  };

  useEffect(() => {
    fetchSubjects();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const url = editId
        ? `${API_URL}/update/${editId}`
        : `${API_URL}/add`;

      const response = await fetch(url, {
        method: editId ? "PUT" : "POST",
        headers: getHeaders(),
        body: JSON.stringify(form)
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Operation failed");
      }

      alert(data.message);

      setShowForm(false);
      setEditId(null);

      setForm({
        subjectName: "",
        subjectCode: "",
        class: "",
        teacherName: ""
      });

      fetchSubjects();
    } catch (error) {
      alert(error.message);
    }
  };

  const handleEdit = (subject) => {
    setForm({
      subjectName: subject.subjectName || "",
      subjectCode: subject.subjectCode || "",
      class: subject.class || "",
      teacherName: subject.teacherName || ""
    });

    setEditId(subject._id);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this subject?")) {
      return;
    }

    try {
      const response = await fetch(`${API_URL}/delete/${id}`, {
        method: "DELETE",
        headers: getHeaders()
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Delete failed");
      }

      alert(data.message);
      fetchSubjects();
    } catch (error) {
      alert(error.message);
    }
  };

  const filteredSubjects = subjects.filter((subject) =>
    `${subject.subjectName} ${subject.subjectCode} ${subject.class || ""}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold">Subjects</h1>
          <p className="text-gray-500 mt-1">Manage school subjects</p>
        </div>

        <button
          onClick={() => {
            setEditId(null);
            setForm({
              subjectName: "",
              subjectCode: "",
              class: "",
              teacherName: ""
            });
            setShowForm(true);
          }}
          className="bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center gap-2"
        >
          <Plus size={18} /> Add Subject
        </button>
      </div>

      <div className="bg-white p-4 rounded-xl shadow">
        <div className="flex items-center border rounded-lg px-3 mb-5">
          <Search size={18} className="text-gray-400" />

          <input
            type="text"
            placeholder="Search subjects..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="p-3 outline-none w-full"
          />
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-100">
              <tr>
                <th className="p-3">Subject Name</th>
                <th className="p-3">Subject Code</th>
                <th className="p-3">Class</th>
                <th className="p-3">Teacher</th>
                <th className="p-3">Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredSubjects.map((subject) => (
                <tr key={subject._id} className="border-b">
                  <td className="p-3">{subject.subjectName}</td>
                  <td className="p-3">{subject.subjectCode}</td>
                  <td className="p-3">{subject.class}</td>
                  <td className="p-3">{subject.teacherName}</td>

                  <td className="p-3">
                    <div className="flex gap-3">
                      <button
                        onClick={() => handleEdit(subject)}
                        className="text-blue-600"
                      >
                        <Pencil size={18} />
                      </button>

                      <button
                        onClick={() => handleDelete(subject._id)}
                        className="text-red-600"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {filteredSubjects.length === 0 && (
                <tr>
                  <td colSpan="5" className="text-center p-6 text-gray-500">
                    No subjects found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {showForm && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl p-6 w-full max-w-lg">
            <div className="flex justify-between mb-5">
              <h2 className="text-xl font-bold">
                {editId ? "Edit Subject" : "Add Subject"}
              </h2>

              <button onClick={() => setShowForm(false)}>
                <X />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="text"
                placeholder="Subject Name"
                required
                value={form.subjectName}
                onChange={(e) =>
                  setForm({ ...form, subjectName: e.target.value })
                }
                className="w-full border p-3 rounded-lg"
              />

              <input
                type="text"
                placeholder="Subject Code"
                required
                value={form.subjectCode}
                onChange={(e) =>
                  setForm({ ...form, subjectCode: e.target.value })
                }
                className="w-full border p-3 rounded-lg"
              />

              <input
                type="text"
                placeholder="Class"
                required
                value={form.class}
                onChange={(e) =>
                  setForm({ ...form, class: e.target.value })
                }
                className="w-full border p-3 rounded-lg"
              />

              <input
                type="text"
                placeholder="Teacher Name"
                required
                value={form.teacherName}
                onChange={(e) =>
                  setForm({ ...form, teacherName: e.target.value })
                }
                className="w-full border p-3 rounded-lg"
              />

              <button
                type="submit"
                className="w-full bg-blue-700 text-white p-3 rounded-lg"
              >
                {editId ? "Update Subject" : "Add Subject"}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Subjects;
