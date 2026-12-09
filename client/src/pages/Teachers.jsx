
import { useState } from "react";
import { Plus, Search, Pencil, Trash2 } from "lucide-react";

function Teachers() {
  const [teachers, setTeachers] = useState([
    {
      id: 1,
      name: "Amit Sharma",
      subject: "Mathematics",
      email: "amit@gmail.com",
      phone: "9876543210"
    },
    {
      id: 2,
      name: "Priya Verma",
      subject: "English",
      email: "priya@gmail.com",
      phone: "9876543211"
    }
  ]);

  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState(null);

  const [form, setForm] = useState({
    name: "",
    subject: "",
    email: "",
    phone: ""
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    if (editId) {
      setTeachers(teachers.map(t =>
        t.id === editId ? { ...form, id: editId } : t
      ));
    } else {
      setTeachers([...teachers, { ...form, id: Date.now() }]);
    }

    setForm({ name: "", subject: "", email: "", phone: "" });
    setEditId(null);
    setShowForm(false);
  };

  const handleEdit = (teacher) => {
    setForm({
      name: teacher.name,
      subject: teacher.subject,
      email: teacher.email,
      phone: teacher.phone
    });
    setEditId(teacher.id);
    setShowForm(true);
  };

  const handleDelete = (id) => {
    if (window.confirm("Delete this teacher?")) {
      setTeachers(teachers.filter(t => t.id !== id));
    }
  };

  const filteredTeachers = teachers.filter(t =>
    `${t.name} ${t.subject} ${t.email}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="p-6">

      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold">Teachers Management</h1>
          <p className="text-gray-500 mt-1">Manage all teachers</p>
        </div>

        <button
          onClick={() => {
            setForm({ name: "", subject: "", email: "", phone: "" });
            setEditId(null);
            setShowForm(true);
          }}
          className="bg-blue-600 text-white px-5 py-3 rounded-lg flex gap-2"
        >
          <Plus /> Add Teacher
        </button>
      </div>

      <div className="bg-white p-5 rounded-xl shadow">

        <div className="relative mb-5">
          <Search className="absolute left-3 top-3 text-gray-400" />
          <input
            placeholder="Search teacher..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full border p-3 pl-10 rounded-lg"
          />
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-100">
              <tr>
                <th className="p-3">Name</th>
                <th className="p-3">Subject</th>
                <th className="p-3">Email</th>
                <th className="p-3">Phone</th>
                <th className="p-3">Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredTeachers.map(teacher => (
                <tr key={teacher.id} className="border-b">
                  <td className="p-3">{teacher.name}</td>
                  <td className="p-3">{teacher.subject}</td>
                  <td className="p-3">{teacher.email}</td>
                  <td className="p-3">{teacher.phone}</td>

                  <td className="p-3">
                    <div className="flex gap-3">
                      <button onClick={() => handleEdit(teacher)}>
                        <Pencil className="text-blue-600" />
                      </button>

                      <button onClick={() => handleDelete(teacher.id)}>
                        <Trash2 className="text-red-600" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {filteredTeachers.length === 0 && (
            <p className="text-center p-5 text-gray-500">
              No teachers found.
            </p>
          )}
        </div>
      </div>

      {showForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl p-6 w-full max-w-lg">

            <h2 className="text-xl font-bold mb-5">
              {editId ? "Edit Teacher" : "Add New Teacher"}
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4">
              {[
                ["name", "Teacher Name"],
                ["subject", "Subject"],
                ["email", "Email Address"],
                ["phone", "Phone Number"]
              ].map(([key, label]) => (
                <input
                  key={key}
                  placeholder={label}
                  type={key === "email" ? "email" : "text"}
                  required
                  value={form[key]}
                  onChange={e =>
                    setForm({ ...form, [key]: e.target.value })
                  }
                  className="w-full border p-3 rounded-lg"
                />
              ))}

              <button className="w-full bg-blue-600 text-white p-3 rounded-lg">
                {editId ? "Update Teacher" : "Save Teacher"}
              </button>
            </form>

            <button
              onClick={() => setShowForm(false)}
              className="w-full mt-3 border p-3 rounded-lg"
            >
              Cancel
            </button>

          </div>
        </div>
      )}

    </div>
  );
}

export default Teachers;
