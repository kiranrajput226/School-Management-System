import { useState, useEffect } from "react";
import { Plus, Pencil, Trash2, Search } from "lucide-react";

const API_URL = "https://school-management-system-qj34.onrender.com/api/fees";

const getHeaders = () => ({
  "Content-Type": "application/json",
  Authorization: `Bearer ${localStorage.getItem("token")}`
});

function Fees() {
  const [fees, setFees] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState(null);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  const [form, setForm] = useState({
    name: "",
    className: "",
    total: "",
    paid: ""
  });

  // Fetch Fees from Backend
  const fetchFees = async () => {
    try {
      setLoading(true);

      const response = await fetch(API_URL, {
        headers: getHeaders()
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to fetch fees");
      }

      const formattedFees = (data.fees || []).map(fee => ({
        id: fee._id,
        name: fee.studentName,
        className: fee.class,
        total: Number(fee.totalFees),
        paid: Number(fee.paidFees)
      }));

      setFees(formattedFees);
    } catch (error) {
      console.error("Fees Fetch Error:", error);
      alert(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFees();
  }, []);

  // Summary
  const totalFees = fees.reduce((sum, f) => sum + f.total, 0);
  const paidFees = fees.reduce((sum, f) => sum + f.paid, 0);
  const pendingFees = totalFees - paidFees;

  // Add / Update Fee
  const handleSubmit = async (e) => {
    e.preventDefault();

    const total = Number(form.total);
    const paid = Number(form.paid);

    if (
      !Number.isFinite(total) ||
      !Number.isFinite(paid) ||
      total < 0 ||
      paid < 0 ||
      paid > total
    ) {
      alert("Please enter valid fee amounts.");
      return;
    }

    const feeData = {
      studentName: form.name.trim(),
      class: form.className.trim(),
      totalFees: total,
      paidFees: paid
    };

    if (!feeData.studentName || !feeData.class) {
      alert("Please enter student name and class.");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(
        editId ? `${API_URL}/update/${editId}` : `${API_URL}/add`,
        {
          method: editId ? "PUT" : "POST",
          headers: getHeaders(),
          body: JSON.stringify(feeData)
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to save fee");
      }

      alert(editId ? "Fee Updated Successfully!" : "Fee Added Successfully!");

      setForm({
        name: "",
        className: "",
        total: "",
        paid: ""
      });

      setEditId(null);
      setShowForm(false);

      await fetchFees();
    } catch (error) {
      console.error("Fee Save Error:", error);
      alert(error.message);
    } finally {
      setLoading(false);
    }
  };

  // Edit Fee
  const handleEdit = (fee) => {
    setForm({
      name: fee.name,
      className: fee.className,
      total: String(fee.total),
      paid: String(fee.paid)
    });

    setEditId(fee.id);
    setShowForm(true);
  };

  // Delete Fee
  const handleDelete = async (id) => {
    if (!window.confirm("Delete this fee record?")) {
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(`${API_URL}/delete/${id}`, {
        method: "DELETE",
        headers: getHeaders()
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to delete fee");
      }

      alert("Fee Deleted Successfully!");
      await fetchFees();
    } catch (error) {
      console.error("Fee Delete Error:", error);
      alert(error.message);
    } finally {
      setLoading(false);
    }
  };

  const filteredFees = fees.filter(f =>
    `${f.name} ${f.className}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="p-6">

      <h1 className="text-3xl font-bold mb-2">Fees Management</h1>
      <p className="text-gray-500 mb-6">Manage student fee records</p>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-6">

        <div className="bg-blue-50 p-6 rounded-xl">
          <p className="text-blue-700">Total Fees</p>
          <h2 className="text-3xl font-bold mt-2">
            ₹{totalFees.toLocaleString("en-IN")}
          </h2>
        </div>

        <div className="bg-green-50 p-6 rounded-xl">
          <p className="text-green-700">Paid Fees</p>
          <h2 className="text-3xl font-bold mt-2">
            ₹{paidFees.toLocaleString("en-IN")}
          </h2>
        </div>

        <div className="bg-red-50 p-6 rounded-xl">
          <p className="text-red-700">Pending Fees</p>
          <h2 className="text-3xl font-bold mt-2">
            ₹{pendingFees.toLocaleString("en-IN")}
          </h2>
        </div>

      </div>

      {/* Fee Table */}
      <div className="bg-white p-5 rounded-xl shadow-sm">

        <div className="flex flex-wrap justify-between gap-4 mb-5">

          <div className="relative">
            <Search className="absolute left-3 top-3 text-gray-400" />

            <input
              placeholder="Search student..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="border p-3 pl-10 rounded-lg"
            />
          </div>

          <button
            onClick={() => {
              setForm({
                name: "",
                className: "",
                total: "",
                paid: ""
              });
              setEditId(null);
              setShowForm(true);
            }}
            className="bg-blue-600 text-white px-5 py-3 rounded-lg flex gap-2"
          >
            <Plus /> Add Fee
          </button>

        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">

            <thead className="bg-gray-100">
              <tr>
                <th className="p-3">Student</th>
                <th className="p-3">Class</th>
                <th className="p-3">Total Fee</th>
                <th className="p-3">Paid</th>
                <th className="p-3">Pending</th>
                <th className="p-3">Status</th>
                <th className="p-3">Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredFees.map(fee => {
                const pending = fee.total - fee.paid;

                return (
                  <tr key={fee.id} className="border-b">
                    <td className="p-3 font-medium">{fee.name}</td>
                    <td className="p-3">{fee.className}</td>
                    <td className="p-3">
                      ₹{fee.total.toLocaleString("en-IN")}
                    </td>
                    <td className="p-3 text-green-600">
                      ₹{fee.paid.toLocaleString("en-IN")}
                    </td>
                    <td className="p-3 text-red-600">
                      ₹{pending.toLocaleString("en-IN")}
                    </td>

                    <td className="p-3">
                      <span className={`px-3 py-1 rounded-full text-sm ${
                        pending === 0
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-700"
                      }`}>
                        {pending === 0 ? "Paid" : "Pending"}
                      </span>
                    </td>

                    <td className="p-3">
                      <div className="flex gap-3">
                        <button onClick={() => handleEdit(fee)}>
                          <Pencil className="text-blue-600" />
                        </button>

                        <button onClick={() => handleDelete(fee.id)}>
                          <Trash2 className="text-red-600" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>

          </table>

          {loading && (
            <p className="text-center p-5 text-gray-500">
              Loading fees...
            </p>
          )}

          {!loading && filteredFees.length === 0 && (
            <p className="text-center p-5 text-gray-500">
              No fee records found.
            </p>
          )}
        </div>
      </div>

      {/* Add Fee Form */}
      {showForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl p-6 w-full max-w-lg">

            <h2 className="text-xl font-bold mb-5">
              {editId ? "Edit Fee" : "Add New Fee"}
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4">

              {[
                ["name", "Student Name"],
                ["className", "Class"],
                ["total", "Total Fees"],
                ["paid", "Paid Fees"]
              ].map(([key, label]) => (
                <input
                  key={key}
                  type={key === "total" || key === "paid" ? "number" : "text"}
                  min={key === "total" || key === "paid" ? "0" : undefined}
                  placeholder={label}
                  required
                  value={form[key]}
                  onChange={e =>
                    setForm({ ...form, [key]: e.target.value })
                  }
                  className="w-full border p-3 rounded-lg"
                />
              ))}

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-blue-600 text-white p-3 rounded-lg disabled:opacity-50"
              >
                {loading
                  ? "Please Wait..."
                  : editId
                    ? "Update Fee"
                    : "Save Fee"}
              </button>

            </form>

            <button
              onClick={() => {
                setShowForm(false);
                setEditId(null);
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

export default Fees;
