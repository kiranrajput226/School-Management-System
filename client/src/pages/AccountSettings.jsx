
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function AccountSettings() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    currentPassword: "",
    newEmail: "",
    newPassword: ""
  });

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setLoading(true);

    try {
      const token = localStorage.getItem("token");

      if (!token) {
        throw new Error("Please login first");
      }

      const response = await fetch(
        "https://school-management-system-qj34.onrender.com/api/auth/update-account",
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
          },
          body: JSON.stringify(form)
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Account Update Failed");
      }

      localStorage.removeItem("token");

      setMessage(
        "Account Updated Successfully! Please Login Again."
      );

      setForm({
        currentPassword: "",
        newEmail: "",
        newPassword: ""
      });

      setTimeout(() => {
        navigate("/login");
      }, 2000);

    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">

      <div className="bg-white w-full max-w-lg p-8 rounded-xl shadow-lg">

        <h1 className="text-2xl font-bold text-blue-900 text-center">
          Account Settings
        </h1>

        <p className="text-gray-500 text-center mt-2 mb-6">
          Update your Email and Password
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">

          <input
            type="password"
            name="currentPassword"
            placeholder="Current Password"
            value={form.currentPassword}
            onChange={handleChange}
            required
            className="w-full border rounded-lg p-3"
          />

          <hr />

          <input
            type="email"
            name="newEmail"
            placeholder="New Email"
            value={form.newEmail}
            onChange={handleChange}
            required
            className="w-full border rounded-lg p-3"
          />

          <input
            type="password"
            name="newPassword"
            placeholder="New Password (minimum 8 characters)"
            value={form.newPassword}
            onChange={handleChange}
            minLength={8}
            required
            className="w-full border rounded-lg p-3"
          />

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-700 text-white p-3 rounded-lg hover:bg-blue-800 disabled:opacity-50"
          >
            {loading ? "Updating..." : "Update Account"}
          </button>

        </form>

        {message && (
          <p className="text-center mt-4 text-blue-600">
            {message}
          </p>
        )}

        <button
          onClick={() => navigate("/login")}
          className="w-full mt-4 text-gray-600 hover:text-blue-700"
        >
          Back to Login
        </button>

      </div>
    </div>
  );
}

export default AccountSettings;
