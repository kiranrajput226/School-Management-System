
import { useState, useEffect } from "react";
import {
  Save,
  Search,
  Trash2
} from "lucide-react";

const API = "https://school-management-system-qj34.onrender.com/api";

function Attendance() {
  const [date, setDate] = useState(
    new Date().toISOString().split("T")[0]
  );

  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState("");
  const [className, setClassName] = useState("All Classes");
  const [loading, setLoading] = useState(true);
  const [saved, setSaved] = useState(false);

  const getHeaders = () => ({
    "Content-Type": "application/json",
    Authorization: `Bearer ${localStorage.getItem("token")}`
  });

  // Fetch Students and Attendance
  const fetchData = async () => {
    try {
      const [studentResponse, attendanceResponse] = await Promise.all([
        fetch(`${API}/students`, {
          headers: getHeaders()
        }),
        fetch(`${API}/attendance`, {
          headers: getHeaders()
        })
      ]);

      const studentData = await studentResponse.json();
      const attendanceData = await attendanceResponse.json();

      if (!studentResponse.ok) {
        throw new Error(studentData.message || "Students fetch failed");
      }

      if (!attendanceResponse.ok) {
        throw new Error(attendanceData.message || "Attendance fetch failed");
      }

      const studentList = Array.isArray(studentData)
        ? studentData
        : studentData.students || [];

      const recordList = attendanceData.attendance || [];

      const updatedStudents = studentList
        .map((student) => {
          const studentRecords = recordList.filter((record) => {
            const recordDate = record.date
              ? new Date(record.date).toISOString().split("T")[0]
              : "";

            return (
              record.studentName === student.name &&
              record.class === student.class &&
              recordDate === date
            );
          });

          // If this student has a deleted attendance record
          // for this date, hide the row.
          const deletedRecord = studentRecords.find(
            (record) => record.isDeleted === true
          );

          if (deletedRecord) {
            return null;
          }

          const existingRecord = studentRecords.find(
            (record) => record.isDeleted !== true
          );

          return {
            ...student,
            status: existingRecord?.status || "Present",
            attendanceId: existingRecord?._id || null
          };
        })
        .filter(Boolean);

      setStudents(updatedStudents);

    } catch (error) {
      alert(error.message);
    } finally {
      setLoading(false);
    }
  };

  // Fetch data when date changes
  useEffect(() => {
    setLoading(true);
    fetchData();
  }, [date]);

  // Change Attendance Status
  const handleStatus = (id, status) => {
    setStudents((previous) =>
      previous.map((student) =>
        student._id === id
          ? { ...student, status }
          : student
      )
    );

    setSaved(false);
  };

  // Save Attendance
  const handleSave = async () => {
    try {
      const selectedStudents = students.filter(
        (student) =>
          className === "All Classes" ||
          student.class === className
      );

      if (selectedStudents.length === 0) {
        alert("No students found!");
        return;
      }

      for (const student of selectedStudents) {
        const attendanceData = {
          studentName: student.name,
          class: student.class,
          date,
          status: student.status
        };

        const url = student.attendanceId
          ? `${API}/attendance/update/${student.attendanceId}`
          : `${API}/attendance/add`;

        const response = await fetch(url, {
          method: student.attendanceId ? "PUT" : "POST",
          headers: getHeaders(),
          body: JSON.stringify(attendanceData)
        });

        const result = await response.json();

        if (!response.ok) {
          throw new Error(result.message || "Attendance save failed");
        }
      }

      await fetchData();

      setSaved(true);
      alert("Attendance saved successfully!");

    } catch (error) {
      alert(error.message);
    }
  };

  // Delete Attendance
  const handleDelete = async (id) => {
    if (!id) {
      alert("Please save attendance first!");
      return;
    }

    const confirmDelete = window.confirm(
      "Are you sure you want to delete this attendance record?"
    );

    if (!confirmDelete) return;

    try {
      const response = await fetch(
        `${API}/attendance/delete/${id}`,
        {
          method: "DELETE",
          headers: getHeaders()
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Delete failed");
      }

      // Remove row immediately from current page
      setStudents((previous) =>
        previous.filter(
          (student) => student.attendanceId !== id
        )
      );

      setSaved(false);

      alert("Attendance deleted successfully!");

    } catch (error) {
      alert(error.message);
    }
  };

  // Class Options
  const classOptions = [
    ...new Set(
      students.map((student) => student.class).filter(Boolean)
    )
  ];

  // Search and Class Filter
  const filteredStudents = students.filter((student) => {
    const matchesSearch =
      `${student.name} ${student.rollNumber}`
        .toLowerCase()
        .includes(search.toLowerCase());

    const matchesClass =
      className === "All Classes" ||
      student.class === className;

    return matchesSearch && matchesClass;
  });

  // Attendance Counts
  const presentCount = filteredStudents.filter(
    (student) => student.status === "Present"
  ).length;

  const absentCount = filteredStudents.filter(
    (student) => student.status === "Absent"
  ).length;

  return (
    <div className="p-4 md:p-6 space-y-6">

      {/* Heading */}
      <div>
        <h1 className="text-2xl font-bold text-gray-800">
          Attendance Management
        </h1>
        <p className="text-gray-500 mt-1">
          Manage student daily attendance
        </p>
      </div>

      {/* Date and Class */}
      <div className="bg-white rounded-xl shadow-sm p-5 grid grid-cols-1 md:grid-cols-2 gap-5">

        <div>
          <label className="block text-sm font-medium text-gray-600 mb-2">
            Select Date
          </label>

          <input
            type="date"
            value={date}
            onChange={(e) => {
              setDate(e.target.value);
              setSaved(false);
            }}
            className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-600 mb-2">
            Select Class
          </label>

          <select
            value={className}
            onChange={(e) => setClassName(e.target.value)}
            className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="All Classes">All Classes</option>

            {classOptions.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">

        <div className="bg-white rounded-xl shadow-sm p-5">
          <p className="text-gray-500 text-sm">Total Students</p>
          <h2 className="text-2xl font-bold text-gray-800 mt-2">
            {filteredStudents.length}
          </h2>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-5">
          <p className="text-gray-500 text-sm">Present Students</p>
          <h2 className="text-2xl font-bold text-green-600 mt-2">
            {presentCount}
          </h2>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-5">
          <p className="text-gray-500 text-sm">Absent Students</p>
          <h2 className="text-2xl font-bold text-red-600 mt-2">
            {absentCount}
          </h2>
        </div>

      </div>

      {/* Student Attendance */}
      <div className="bg-white rounded-xl shadow-sm p-5">

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-5">

          <h2 className="text-lg font-semibold text-gray-800">
            Student Attendance
          </h2>

          <div className="relative">
            <Search
              size={18}
              className="absolute left-3 top-3 text-gray-400"
            />

            <input
              type="text"
              placeholder="Search student..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="border border-gray-300 rounded-lg pl-10 pr-4 py-2 w-full sm:w-64 outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

        </div>

        {loading ? (
          <p className="text-center py-8 text-gray-500">
            Loading students...
          </p>
        ) : (
          <div className="overflow-x-auto">

            <table className="w-full text-left min-w-[750px]">

              <thead className="bg-gray-50 text-gray-600">
                <tr>
                  <th className="p-3">Roll No.</th>
                  <th className="p-3">Student Name</th>
                  <th className="p-3">Class</th>
                  <th className="p-3">Attendance</th>
                  <th className="p-3">Actions</th>
                </tr>
              </thead>

              <tbody>

                {filteredStudents.map((student) => (
                  <tr
                    key={student._id}
                    className="border-b border-gray-100"
                  >

                    <td className="p-3">
                      {student.rollNumber}
                    </td>

                    <td className="p-3 font-medium text-gray-800">
                      {student.name}
                    </td>

                    <td className="p-3">
                      {student.class}
                    </td>

                    <td className="p-3">
                      <div className="flex gap-2">

                        <button
                          onClick={() =>
                            handleStatus(student._id, "Present")
                          }
                          className={`px-3 py-2 rounded-lg text-sm ${
                            student.status === "Present"
                              ? "bg-green-600 text-white"
                              : "bg-gray-100 text-gray-600"
                          }`}
                        >
                          Present
                        </button>

                        <button
                          onClick={() =>
                            handleStatus(student._id, "Absent")
                          }
                          className={`px-3 py-2 rounded-lg text-sm ${
                            student.status === "Absent"
                              ? "bg-red-600 text-white"
                              : "bg-gray-100 text-gray-600"
                          }`}
                        >
                          Absent
                        </button>

                      </div>
                    </td>

                    <td className="p-3">
                      <button
                        onClick={() =>
                          handleDelete(student.attendanceId)
                        }
                        disabled={!student.attendanceId}
                        className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-3 py-2 rounded-lg text-sm disabled:opacity-40 disabled:cursor-not-allowed"
                      >
                        <Trash2 size={16} />
                        Delete
                      </button>
                    </td>

                  </tr>
                ))}

                {filteredStudents.length === 0 && (
                  <tr>
                    <td
                      colSpan="5"
                      className="text-center p-6 text-gray-500"
                    >
                      No students found
                    </td>
                  </tr>
                )}

              </tbody>

            </table>

          </div>
        )}

        {/* Save Button */}
        <div className="mt-5 flex flex-col sm:flex-row sm:items-center gap-3">

          <button
            onClick={handleSave}
            disabled={loading || filteredStudents.length === 0}
            className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-lg disabled:opacity-50"
          >
            <Save size={18} />
            Save Attendance
          </button>

          {saved && (
            <p className="text-green-600 text-sm">
              Attendance saved successfully!
            </p>
          )}

        </div>

      </div>

    </div>
  );
}

export default Attendance;
