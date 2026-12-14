
import { useState, useEffect } from "react";
import { Plus, Search, Pencil, Trash2, X } from "lucide-react";

function Marks() {
  const [marks, setMarks] = useState([]);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState(null);

  const emptyForm = {
    studentName: "",
    subjectName: "",
    class: "",
    obtainedMarks: "",
    totalMarks: "",
    examType: ""
  };

  const [form, setForm] = useState(emptyForm);

 const API_URL = "https://school-management-system-qj34.onrender.com/api/marks";

  const getHeaders = () => ({
    "Content-Type": "application/json",
    Authorization: `Bearer ${localStorage.getItem("token")}`
  });

  const fetchMarks = async () => {
    try {
      const response = await fetch(API_URL, {
        headers: getHeaders()
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to fetch marks");
      }

      setMarks(Array.isArray(data) ? data : data.marks || []);
    } catch (error) {
      console.log(error.message);
    }
  };

  useEffect(() => {
    fetchMarks();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (Number(form.obtainedMarks) > Number(form.totalMarks)) {
      alert("Obtained marks cannot be greater than total marks");
      return;
    }

    try {
      const url = editId
        ? `${API_URL}/update/${editId}`
        : `${API_URL}/add`;

      const response = await fetch(url, {
        method: editId ? "PUT" : "POST",
        headers: getHeaders(),
        body: JSON.stringify({
          ...form,
          obtainedMarks: Number(form.obtainedMarks),
          totalMarks: Number(form.totalMarks)
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Operation failed");
      }

      alert(data.message);

      setShowForm(false);
      setEditId(null);
      setForm(emptyForm);
      fetchMarks();
    } catch (error) {
      alert(error.message);
    }
  };

  const handleEdit = (item) => {
    setForm({
      studentName: item.studentName || "",
      subjectName: item.subjectName || "",
      class: item.class || "",
      obtainedMarks: item.obtainedMarks ?? "",
      totalMarks: item.totalMarks ?? "",
      examType: item.examType || ""
    });

    setEditId(item._id);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete these marks?")) {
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
      fetchMarks();
    } catch (error) {
      alert(error.message);
    }
  };

  const filteredMarks = marks.filter((item) =>
    `${item.studentName} ${item.subjectName} ${item.class} ${item.examType}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold">Marks</h1>
          <p className="text-gray-500 mt-1">Manage student marks</p>
        </div>

        <button
          onClick={() => {
            setEditId(null);
            setForm(emptyForm);
            setShowForm(true);
          }}
          className="bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center gap-2"
        >
          <Plus size={18} /> Add Marks
        </button>
      </div>

      <div className="bg-white p-4 rounded-xl shadow">
        <div className="flex items-center border rounded-lg px-3 mb-5">
          <Search size={18} className="text-gray-400" />
          <input
            type="text"
            placeholder="Search marks..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="p-3 outline-none w-full"
          />
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-100">
              <tr>
                <th className="p-3">Student</th>
                <th className="p-3">Subject</th>
                <th className="p-3">Class</th>
                <th className="p-3">Exam Type</th>
                <th className="p-3">Obtained</th>
                <th className="p-3">Total</th>
                <th className="p-3">Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredMarks.map((item) => (
                <tr key={item._id} className="border-b">
                  <td className="p-3">{item.studentName}</td>
                  <td className="p-3">{item.subjectName}</td>
                  <td className="p-3">{item.class}</td>
                  <td className="p-3">{item.examType}</td>
                  <td className="p-3">{item.obtainedMarks}</td>
                  <td className="p-3">{item.totalMarks}</td>
                  <td className="p-3">
                    <div className="flex gap-3">
                      <button
                        onClick={() => handleEdit(item)}
                        className="text-blue-600"
                      >
                        <Pencil size={18} />
                      </button>

                      <button
                        onClick={() => handleDelete(item._id)}
                        className="text-red-600"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {filteredMarks.length === 0 && (
                <tr>
                  <td colSpan="7" className="text-center p-6 text-gray-500">
                    No marks found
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
                {editId ? "Edit Marks" : "Add Marks"}
              </h2>

              <button onClick={() => setShowForm(false)}>
                <X />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="text"
                placeholder="Student Name"
                required
                value={form.studentName}
                onChange={(e) =>
                  setForm({ ...form, studentName: e.target.value })
                }
                className="w-full border p-3 rounded-lg"
              />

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
                placeholder="Exam Type (e.g. Mid Term)"
                required
                value={form.examType}
                onChange={(e) =>
                  setForm({ ...form, examType: e.target.value })
                }
                className="w-full border p-3 rounded-lg"
              />

              <input
                type="number"
                placeholder="Obtained Marks"
                required
                min="0"
                value={form.obtainedMarks}
                onChange={(e) =>
                  setForm({ ...form, obtainedMarks: e.target.value })
                }
                className="w-full border p-3 rounded-lg"
              />

              <input
                type="number"
                placeholder="Total Marks"
                required
                min="1"
                value={form.totalMarks}
                onChange={(e) =>
                  setForm({ ...form, totalMarks: e.target.value })
                }
                className="w-full border p-3 rounded-lg"
              />

              <button
                type="submit"
                className="w-full bg-blue-700 text-white p-3 rounded-lg"
              >
                {editId ? "Update Marks" : "Add Marks"}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Marks;
