
import { useState, useEffect } from "react";
import { Plus, Pencil, Trash2, Search } from "lucide-react";

function Classes() {
  const [classes, setClasses] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState(null);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const emptyForm = {
    className: "",
    section: "",
    classTeacher: "",
    roomNumber: ""
  };

  const [form, setForm] = useState(emptyForm);

  const API = "https://school-management-system-qj34.onrender.com/api/classes";

  const getHeaders = () => ({
    "Content-Type": "application/json",
    Authorization: `Bearer ${localStorage.getItem("token")}`
  });

  // Fetch Classes
  const fetchClasses = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(API, {
        headers: getHeaders()
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to fetch classes");
      }

      setClasses(data.classes || []);
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchClasses();
  }, []);

  // Add or Update Class
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setError("");

      const url = editId
        ? `${API}/update/${editId}`
        : `${API}/add`;

      const response = await fetch(url, {
        method: editId ? "PUT" : "POST",
        headers: getHeaders(),
        body: JSON.stringify(form)
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to save class");
      }

      setForm(emptyForm);
      setEditId(null);
      setShowForm(false);

      await fetchClasses();

    } catch (error) {
      setError(error.message);
    }
  };

  // Edit Class
  const handleEdit = (item) => {
    setForm({
      className: item.className || "",
      section: item.section || "",
      classTeacher: item.classTeacher || "",
      roomNumber: item.roomNumber || ""
    });

    setEditId(item._id);
    setShowForm(true);
  };

  // Delete Class
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this class?")) {
      return;
    }

    try {
      setError("");

      const response = await fetch(`${API}/delete/${id}`, {
        method: "DELETE",
        headers: getHeaders()
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to delete class");
      }

      await fetchClasses();

    } catch (error) {
      setError(error.message);
    }
  };

  const filteredClasses = classes.filter((c) =>
    `${c.className} ${c.section} ${c.classTeacher}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="p-6">

      <div className="flex flex-wrap justify-between items-center gap-4 mb-6">
        <div>
          <h1 className="text-3xl font-bold">Classes Management</h1>
          <p className="text-gray-500 mt-1">
            Manage school classes and sections
          </p>
        </div>

        <button
          onClick={() => {
            setForm(emptyForm);
            setEditId(null);
            setShowForm(true);
          }}
          className="bg-blue-600 text-white px-5 py-3 rounded-lg flex gap-2"
        >
          <Plus /> Add Class
        </button>
      </div>

      {error && (
        <p className="bg-red-100 text-red-700 p-3 rounded-lg mb-4">
          {error}
        </p>
      )}

      <div className="bg-white rounded-xl shadow p-5">

        <div className="relative mb-5">
          <Search className="absolute left-3 top-3 text-gray-400" />

          <input
            placeholder="Search classes..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full border p-3 pl-10 rounded-lg"
          />
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-100">
              <tr>
                <th className="p-3">Class</th>
                <th className="p-3">Section</th>
                <th className="p-3">Class Teacher</th>
                <th className="p-3">Room Number</th>
                <th className="p-3">Actions</th>
              </tr>
            </thead>

            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="5" className="text-center p-5">
                    Loading classes...
                  </td>
                </tr>
              ) : filteredClasses.length > 0 ? (
                filteredClasses.map((item) => (
                  <tr key={item._id} className="border-b">
                    <td className="p-3 font-medium">{item.className}</td>
                    <td className="p-3">{item.section}</td>
                    <td className="p-3">{item.classTeacher}</td>
                    <td className="p-3">{item.roomNumber}</td>

                    <td className="p-3">
                      <div className="flex gap-3">
                        <button onClick={() => handleEdit(item)}>
                          <Pencil className="text-blue-600" />
                        </button>

                        <button onClick={() => handleDelete(item._id)}>
                          <Trash2 className="text-red-600" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="text-center p-5 text-gray-500">
                    No classes found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {showForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl p-6 w-full max-w-lg">

            <h2 className="text-xl font-bold mb-5">
              {editId ? "Edit Class" : "Add New Class"}
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4">

              {[
                ["className", "Class Name"],
                ["section", "Section"],
                ["classTeacher", "Class Teacher"],
                ["roomNumber", "Room Number"]
              ].map(([key, label]) => (
                <input
                  key={key}
                  placeholder={label}
                  type="text"
                  required
                  value={form[key]}
                  onChange={(e) =>
                    setForm({ ...form, [key]: e.target.value })
                  }
                  className="w-full border p-3 rounded-lg"
                />
              ))}

              <button
                type="submit"
                className="w-full bg-blue-600 text-white p-3 rounded-lg"
              >
                {editId ? "Update Class" : "Save Class"}
              </button>

            </form>

            <button
              onClick={() => {
                setShowForm(false);
                setEditId(null);
                setForm(emptyForm);
              }}
              className="w-full border p-3 rounded-lg mt-3"
            >
              Cancel
            </button>

          </div>
        </div>
      )}

    </div>
  );
}

export default Classes;
