import { useState, useEffect } from "react";
import { CalendarCheck, Save, Search } from "lucide-react";

const API_URL = "https://school-management-system-qj34.onrender.com/api";
const getHeaders = () => ({
  "Content-Type": "application/json",
  Authorization: `Bearer ${localStorage.getItem("token")}`
});

function Attendance() {
  const [date, setDate] = useState(
    new Date().toISOString().split("T")[0]
  );

  const [className, setClassName] = useState("Class 10");
  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState("");
  const [saved, setSaved] = useState(false);
  const [loading, setLoading] = useState(false);

  // Fetch students and attendance
  const fetchData = async () => {
    try {
      setLoading(true);

      const studentResponse = await fetch(
        `${API_URL}/students`,
        { headers: getHeaders() }
      );

      const studentData = await studentResponse.json();

      if (!studentResponse.ok) {
        throw new Error(studentData.message || "Unable to fetch students");
      }

      const attendanceResponse = await fetch(
        `${API_URL}/attendance`,
        { headers: getHeaders() }
      );

      const attendanceData = await attendanceResponse.json();

      if (!attendanceResponse.ok) {
        throw new Error(attendanceData.message || "Unable to fetch attendance");
      }

      const allAttendance = Array.isArray(attendanceData.attendance)
        ? attendanceData.attendance
        : [];

      const filteredAttendance = allAttendance.filter(record => {
        const recordDate = new Date(record.date)
          .toISOString()
          .split("T")[0];

        return recordDate === date && record.class === className;
      });

      const studentList = Array.isArray(studentData)
        ? studentData
        : [];

      const formattedStudents = studentList
        .filter(student => student.class === className)
        .map(student => {
          const existingRecord = filteredAttendance.find(
            record => record.studentName === student.name
          );

          return {
            _id: student._id,
            name: student.name,
            roll: student.rollNumber,
            status: existingRecord?.status || "Present",
            attendanceId: existingRecord?._id || null
          };
        });

      setStudents(formattedStudents);
      setSaved(filteredAttendance.length > 0);

    } catch (error) {
      console.error("Attendance Error:", error);
      alert(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [date, className]);

  // Change Status
  const handleStatus = (id, status) => {
    setStudents(prev =>
      prev.map(student =>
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
      if (students.length === 0) {
        alert("No students found in this class!");
        return;
      }

      setLoading(true);

      for (const student of students) {
        const attendanceRecord = {
          studentName: student.name,
          class: className,
          date,
          status: student.status
        };

        const url = student.attendanceId
          ? `${API_URL}/attendance/update/${student.attendanceId}`
          : `${API_URL}/attendance/add`;

        const response = await fetch(url, {
          method: student.attendanceId ? "PUT" : "POST",
          headers: getHeaders(),
          body: JSON.stringify(attendanceRecord)
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Attendance save failed");
        }
      }

      alert("Attendance Saved Successfully!");
      setSaved(true);

      await fetchData();

    } catch (error) {
      alert(error.message);
    } finally {
      setLoading(false);
    }
  };

  const presentCount = students.filter(
    student => student.status === "Present"
  ).length;

  const absentCount = students.filter(
    student => student.status === "Absent"
  ).length;

  const filteredStudents = students.filter(student =>
    `${student.name} ${student.roll}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="p-6">

      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-800">
          Attendance Management
        </h1>

        <p className="text-gray-500 mt-1">
          Mark daily student attendance
        </p>
      </div>

      {/* Class and Date */}
      <div className="bg-white rounded-xl shadow-sm p-6 mb-6">

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

          <div>
            <label className="block mb-2 font-medium">
              Select Class
            </label>

            <select
              value={className}
              onChange={e => setClassName(e.target.value)}
              className="w-full border rounded-lg p-3"
            >
              <option>Class 8</option>
              <option>Class 9</option>
              <option>Class 10</option>
              <option>Class 11</option>
              <option>Class 12</option>
            </select>
          </div>

          <div>
            <label className="block mb-2 font-medium">
              Select Date
            </label>

            <input
              type="date"
              value={date}
              onChange={e => setDate(e.target.value)}
              className="w-full border rounded-lg p-3"
            />
          </div>

        </div>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-6">

        <div className="bg-white p-5 rounded-xl shadow-sm">
          <p className="text-gray-500">Total Students</p>
          <h2 className="text-3xl font-bold mt-2">
            {students.length}
          </h2>
        </div>

        <div className="bg-green-50 p-5 rounded-xl">
          <p className="text-green-700">Present</p>
          <h2 className="text-3xl font-bold text-green-700 mt-2">
            {presentCount}
          </h2>
        </div>

        <div className="bg-red-50 p-5 rounded-xl">
          <p className="text-red-700">Absent</p>
          <h2 className="text-3xl font-bold text-red-700 mt-2">
            {absentCount}
          </h2>
        </div>

      </div>

      {/* Attendance Table */}
      <div className="bg-white p-5 rounded-xl shadow-sm">

        <div className="flex flex-wrap justify-between gap-4 mb-5">

          <h2 className="text-xl font-bold">
            Student Attendance
          </h2>

          <div className="relative">
            <Search
              className="absolute left-3 top-3 text-gray-400"
              size={19}
            />

            <input
              placeholder="Search student..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="border rounded-lg p-2 pl-10"
            />
          </div>

        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">

            <thead className="bg-gray-100">
              <tr>
                <th className="p-3">Roll No.</th>
                <th className="p-3">Student Name</th>
                <th className="p-3">Attendance</th>
              </tr>
            </thead>

            <tbody>

              {loading ? (
                <tr>
                  <td colSpan="3" className="text-center p-6">
                    Loading...
                  </td>
                </tr>
              ) : filteredStudents.length === 0 ? (
                <tr>
                  <td colSpan="3" className="text-center p-6">
                    No students found in this class.
                  </td>
                </tr>
              ) : (
                filteredStudents.map(student => (
                  <tr key={student._id} className="border-b">

                    <td className="p-3">
                      {student.roll || "-"}
                    </td>

                    <td className="p-3 font-medium">
                      {student.name}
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

                  </tr>
                ))
              )}

            </tbody>
          </table>
        </div>

        <button
          onClick={handleSave}
          disabled={loading}
          className="mt-6 bg-blue-600 text-white px-6 py-3 rounded-lg flex items-center gap-2 disabled:opacity-50"
        >
          <Save size={20} />
          {loading ? "Saving..." : "Save Attendance"}
        </button>

        {saved && (
          <p className="text-green-600 mt-3">
            Attendance saved successfully.
          </p>
        )}

      </div>

    </div>
  );
}

export default Attendance;
