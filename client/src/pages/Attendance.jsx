
import { useState } from "react";
import { CalendarCheck, Save, Search } from "lucide-react";

function Attendance() {
  const [date, setDate] = useState(
    new Date().toISOString().split("T")[0]
  );

  const [className, setClassName] = useState("Class 10");

  const [students, setStudents] = useState([
    { id: 1, name: "Rahul Sharma", roll: "101", status: "Present" },
    { id: 2, name: "Priya Verma", roll: "102", status: "Present" },
    { id: 3, name: "Aman Patel", roll: "103", status: "Present" },
    { id: 4, name: "Sneha Singh", roll: "104", status: "Present" },
    { id: 5, name: "Rohit Kumar", roll: "105", status: "Present" }
  ]);

  const [search, setSearch] = useState("");
  const [saved, setSaved] = useState(false);

  const handleStatus = (id, status) => {
    setStudents(students.map(student =>
      student.id === id ? { ...student, status } : student
    ));
    setSaved(false);
  };

  const handleSave = () => {
    const attendanceRecord = {
      date,
      className,
      students
    };

    console.log("Attendance Record:", attendanceRecord);

    setSaved(true);
    alert("Attendance saved successfully!");
  };

  const presentCount = students.filter(
    s => s.status === "Present"
  ).length;

  const absentCount = students.filter(
    s => s.status === "Absent"
  ).length;

  const filteredStudents = students.filter(s =>
    `${s.name} ${s.roll}`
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

      <div className="bg-white rounded-xl shadow-sm p-6 mb-6">

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

          <div>
            <label className="block mb-2 font-medium">
              Select Class
            </label>

            <select
              value={className}
              onChange={e => {
                setClassName(e.target.value);
                setSaved(false);
              }}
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
              onChange={e => {
                setDate(e.target.value);
                setSaved(false);
              }}
              className="w-full border rounded-lg p-3"
            />
          </div>

        </div>
      </div>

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

      <div className="bg-white p-5 rounded-xl shadow-sm">

        <div className="flex flex-wrap justify-between gap-4 mb-5">
          <h2 className="text-xl font-bold">
            Student Attendance
          </h2>

          <div className="relative">
            <Search className="absolute left-3 top-3 text-gray-400" size={19} />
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
              {filteredStudents.map(student => (
                <tr key={student.id} className="border-b">
                  <td className="p-3">{student.roll}</td>
                  <td className="p-3 font-medium">
                    {student.name}
                  </td>

                  <td className="p-3">
                    <div className="flex gap-2">

                      <button
                        onClick={() =>
                          handleStatus(student.id, "Present")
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
                          handleStatus(student.id, "Absent")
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
              ))}
            </tbody>
          </table>
        </div>

        <button
          onClick={handleSave}
          className="mt-6 bg-blue-600 text-white px-6 py-3 rounded-lg flex items-center gap-2"
        >
          <Save size={20} />
          Save Attendance
        </button>

        {saved && (
          <p className="text-green-600 mt-3">
            Attendance saved in current session.
          </p>
        )}

      </div>

    </div>
  );
}

export default Attendance;
