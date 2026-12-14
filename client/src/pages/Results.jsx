
import { useState, useEffect } from "react";
import { Plus, Search, Pencil, Trash2, X } from "lucide-react";

function Results() {
  const [results, setResults] = useState([]);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState(null);

  const initialForm = {
    studentName: "",
    class: "",
    examType: "",
    totalMarks: "",
    obtainedMarks: "",
    grade: "",
    resultStatus: "Pass"
  };

  const [form, setForm] = useState(initialForm);

const API_URL = "https://school-management-system-qj34.onrender.com/api/results";

  const getHeaders = () => ({
    "Content-Type": "application/json",
    Authorization: `Bearer ${localStorage.getItem("token")}`
  });

  const fetchResults = async () => {
    try {
      const response = await fetch(API_URL, {
        headers: getHeaders()
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to fetch results");
      }

      setResults(Array.isArray(data) ? data : data.results || []);
    } catch (error) {
      console.log(error.message);
    }
  };

  useEffect(() => {
    fetchResults();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const total = Number(form.totalMarks);
    const obtained = Number(form.obtainedMarks);

    if (total <= 0 || obtained < 0 || obtained > total) {
      alert("Please enter valid marks. Obtained marks cannot exceed total marks.");
      return;
    }

    // Calculate percentage for backend validation
    const percentage = Number(((obtained / total) * 100).toFixed(2));

    const resultData = {
      studentName: form.studentName,
      class: form.class,
      examType: form.examType,
      totalMarks: total,
      obtainedMarks: obtained,
      percentage,
      grade: form.grade,
      resultStatus: form.resultStatus
    };

    try {
      const url = editId
        ? `${API_URL}/update/${editId}`
        : `${API_URL}/add`;

      const response = await fetch(url, {
        method: editId ? "PUT" : "POST",
        headers: getHeaders(),
        body: JSON.stringify(resultData)
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Operation failed");
      }

      alert(data.message || "Result saved successfully");

      setShowForm(false);
      setEditId(null);
      setForm(initialForm);

      fetchResults();
    } catch (error) {
      alert(error.message);
    }
  };

  const handleEdit = (item) => {
    setForm({
      studentName: item.studentName || "",
      class: item.class || "",
      examType: item.examType || "",
      totalMarks: item.totalMarks ?? "",
      obtainedMarks: item.obtainedMarks ?? "",
      grade: item.grade || "",
      resultStatus: item.resultStatus || "Pass"
    });

    setEditId(item._id);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this result?")) {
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

      alert(data.message || "Result deleted successfully");
      fetchResults();
    } catch (error) {
      alert(error.message);
    }
  };

  const filteredResults = results.filter((item) =>
    `${item.studentName} ${item.class} ${item.examType}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="p-8">

      {/* Heading */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold">Results</h1>
          <p className="text-gray-500 mt-1">
            Manage student results
          </p>
        </div>

        <button
          onClick={() => {
            setEditId(null);
            setForm(initialForm);
            setShowForm(true);
          }}
          className="bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center gap-2"
        >
          <Plus size={18} /> Add Result
        </button>
      </div>

      {/* Search and Table */}
      <div className="bg-white p-4 rounded-xl shadow">

        <div className="flex items-center border rounded-lg px-3 mb-5">
          <Search size={18} className="text-gray-400" />

          <input
            type="text"
            placeholder="Search results..."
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
                <th className="p-3">Class</th>
                <th className="p-3">Exam</th>
                <th className="p-3">Obtained</th>
                <th className="p-3">Total</th>
                <th className="p-3">Grade</th>
                <th className="p-3">Status</th>
                <th className="p-3">Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredResults.map((item) => (
                <tr key={item._id} className="border-b">

                  <td className="p-3">{item.studentName}</td>
                  <td className="p-3">{item.class}</td>
                  <td className="p-3">{item.examType}</td>
                  <td className="p-3">{item.obtainedMarks}</td>
                  <td className="p-3">{item.totalMarks}</td>
                  <td className="p-3">{item.grade}</td>
                  <td className="p-3">{item.resultStatus}</td>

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

              {filteredResults.length === 0 && (
                <tr>
                  <td
                    colSpan="8"
                    className="text-center p-6 text-gray-500"
                  >
                    No results found
                  </td>
                </tr>
              )}
            </tbody>

          </table>
        </div>
      </div>

      {/* Add / Edit Result Form */}
      {showForm && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center p-4 overflow-y-auto">

          <div className="bg-white rounded-xl p-6 w-full max-w-lg my-4">

            <div className="flex justify-between mb-5">
              <h2 className="text-xl font-bold">
                {editId ? "Edit Result" : "Add Result"}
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
                placeholder="Exam Type"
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

              <input
                type="text"
                placeholder="Grade"
                required
                value={form.grade}
                onChange={(e) =>
                  setForm({ ...form, grade: e.target.value })
                }
                className="w-full border p-3 rounded-lg"
              />

              <select
                value={form.resultStatus}
                onChange={(e) =>
                  setForm({ ...form, resultStatus: e.target.value })
                }
                className="w-full border p-3 rounded-lg"
                required
              >
                <option value="Pass">Pass</option>
                <option value="Fail">Fail</option>
              </select>

              <button
                type="submit"
                className="w-full bg-blue-700 text-white p-3 rounded-lg"
              >
                {editId ? "Update Result" : "Add Result"}
              </button>

            </form>
          </div>
        </div>
      )}

    </div>
  );
}

export default Results;
