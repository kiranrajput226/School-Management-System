
import { useState, useEffect } from "react";

import {
  BrowserRouter,
  Routes,
  Route,
  NavLink,
  Navigate,
  useNavigate
} from "react-router-dom";

import {
  LayoutDashboard,
  Users,
  GraduationCap,
  BookOpen,
  CalendarCheck,
  Wallet,
  BookMarked,
  ClipboardList,
  Award,
  BarChart3,
  Activity,
  UserPlus,
  CalendarDays,
  LogOut,
  Settings
} from "lucide-react";

import Login from "./pages/Login.jsx";
import Students from "./pages/Students.jsx";
import Teachers from "./pages/Teachers.jsx";
import Classes from "./pages/Classes.jsx";
import Attendance from "./pages/Attendance.jsx";
import Fees from "./pages/Fees.jsx";
import Subjects from "./pages/Subjects.jsx";
import Marks from "./pages/Marks.jsx";
import Results from "./pages/Results.jsx";
import AccountSettings from "./pages/AccountSettings.jsx";

// Protect pages
function ProtectedRoute({ children }) {
  const token = localStorage.getItem("token");

  return token ? children : <Navigate to="/login" replace />;
}

// Dashboard
function Dashboard() {
  const [stats, setStats] = useState({
    totalStudents: 0,
    totalTeachers: 0,
    totalClasses: 0
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch Dashboard Statistics
  useEffect(() => {
    const fetchStats = async () => {
      try {
        const token = localStorage.getItem("token");

        const response = await fetch(
          "https://school-management-system-qj34.onrender.com/api/dashboard/stats",
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Failed to load statistics");
        }

        setStats(data);

      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  const monthlyData = [
    { month: "Jan", students: 35 },
    { month: "Feb", students: 50 },
    { month: "Mar", students: 40 },
    { month: "Apr", students: 65 },
    { month: "May", students: 55 },
    { month: "Jun", students: 80 }
  ];

  const activities = [
    {
      title: "New Student Added",
      detail: "A new student was registered",
      time: "Recently",
      icon: UserPlus
    },
    {
      title: "Attendance Updated",
      detail: "Student attendance was recorded",
      time: "Recently",
      icon: CalendarDays
    },
    {
      title: "Class Information Updated",
      detail: "Class details were updated",
      time: "Recently",
      icon: BookOpen
    }
  ];

  const cards = [
    {
      title: "Total Students",
      value: stats.totalStudents,
      icon: Users,
      color: "bg-blue-100 text-blue-600"
    },
    {
      title: "Total Teachers",
      value: stats.totalTeachers,
      icon: GraduationCap,
      color: "bg-purple-100 text-purple-600"
    },
    {
      title: "Total Classes",
      value: stats.totalClasses,
      icon: BookOpen,
      color: "bg-green-100 text-green-600"
    }
  ];

  return (
    <div className="p-8 bg-gray-100 min-h-screen">

      <div>
        <h1 className="text-3xl font-bold text-gray-800">
          Dashboard
        </h1>

        <p className="text-gray-500 mt-2">
          Welcome to School Management System
        </p>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">

        {cards.map((card) => {
          const Icon = card.icon;

          return (
            <div
              key={card.title}
              className="bg-white p-6 rounded-xl shadow-sm flex items-center justify-between hover:shadow-md transition"
            >
              <div>
                <p className="text-gray-500">
                  {card.title}
                </p>

                <h2 className="text-3xl font-bold mt-2 text-gray-800">
                  {loading ? "..." : card.value}
                </h2>
              </div>

              <div className={`p-4 rounded-full ${card.color}`}>
                <Icon size={28} />
              </div>
            </div>
          );
        })}

      </div>

      {error && (
        <p className="text-red-600 mt-4">
          Dashboard Error: {error}
        </p>
      )}

      {/* Chart and Activities */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">

        <div className="bg-white p-6 rounded-xl shadow-sm">

          <div className="flex items-center gap-3 mb-6">
            <BarChart3 size={25} className="text-blue-600" />

            <h2 className="text-xl font-bold text-gray-800">
              Monthly Student Overview
            </h2>
          </div>

          <div className="flex items-end justify-around h-64 border-b border-l border-gray-200 px-3">

            {monthlyData.map((item) => (
              <div
                key={item.month}
                className="flex flex-col items-center gap-2"
              >
                <span className="text-sm text-gray-500">
                  {item.students}
                </span>

                <div
                  className="w-8 md:w-12 bg-blue-500 rounded-t-lg hover:bg-blue-700 transition"
                  style={{
                    height: `${item.students * 2}px`
                  }}
                />

                <span className="text-sm text-gray-500">
                  {item.month}
                </span>
              </div>
            ))}

          </div>

          <p className="text-xs text-gray-400 mt-4">
            Monthly student overview (demo data)
          </p>

        </div>

        {/* Recent Activities */}
        <div className="bg-white p-6 rounded-xl shadow-sm">

          <div className="flex items-center gap-3 mb-6">
            <Activity size={25} className="text-blue-600" />

            <h2 className="text-xl font-bold text-gray-800">
              Recent Activities
            </h2>
          </div>

          <div className="space-y-6">

            {activities.map((item, index) => {
              const Icon = item.icon;

              return (
                <div
                  key={index}
                  className="flex items-center gap-4 border-b border-gray-100 pb-5 last:border-0"
                >
                  <div className="bg-blue-100 text-blue-600 p-3 rounded-full">
                    <Icon size={22} />
                  </div>

                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-800">
                      {item.title}
                    </h3>

                    <p className="text-sm text-gray-500 mt-1">
                      {item.detail}
                    </p>
                  </div>

                  <span className="text-xs text-gray-400">
                    {item.time}
                  </span>
                </div>
              );
            })}

          </div>

        </div>

      </div>

      <p className="text-xs text-gray-400 mt-6">
        Student, Teacher and Class statistics are fetched from MongoDB.
        Chart and activities currently use demo data.
      </p>

    </div>
  );
}

// Sidebar Layout
function Layout() {
  const navigate = useNavigate();

  const menu = [
    { name: "Dashboard", path: "/", icon: LayoutDashboard },
    { name: "Students", path: "/students", icon: Users },
    { name: "Teachers", path: "/teachers", icon: GraduationCap },
    { name: "Classes", path: "/classes", icon: BookOpen },
    { name: "Subjects", path: "/subjects", icon: BookMarked },
    { name: "Attendance", path: "/attendance", icon: CalendarCheck },
    { name: "Marks", path: "/marks", icon: ClipboardList },
    { name: "Results", path: "/results", icon: Award },
    { name: "Fees", path: "/fees", icon: Wallet },
    {
      name: "Account Settings",
      path: "/account-settings",
      icon: Settings
    }
  ];

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login", { replace: true });
  };

  return (
    <div className="flex min-h-screen bg-gray-100">

      <aside className="w-64 bg-blue-950 text-white p-5 flex flex-col">

        <h1 className="text-2xl font-bold mb-10">
          School Admin
        </h1>

        <nav className="space-y-3 flex-1">

          {menu.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.name}
                to={item.path}
                end={item.path === "/"}
                className={({ isActive }) =>
                  `flex items-center gap-3 p-3 rounded-lg transition ${
                    isActive
                      ? "bg-blue-600"
                      : "hover:bg-blue-900"
                  }`
                }
              >
                <Icon size={20} />
                {item.name}
              </NavLink>
            );
          })}

        </nav>

        <button
          onClick={handleLogout}
          className="flex items-center gap-3 p-3 mt-6 rounded-lg text-white hover:bg-red-600 transition w-full"
        >
          <LogOut size={20} />
          Logout
        </button>

      </aside>

      <main className="flex-1">

        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/students" element={<Students />} />
          <Route path="/teachers" element={<Teachers />} />
          <Route path="/classes" element={<Classes />} />
          <Route path="/subjects" element={<Subjects />} />
          <Route path="/attendance" element={<Attendance />} />
          <Route path="/marks" element={<Marks />} />
          <Route path="/results" element={<Results />} />
          <Route path="/fees" element={<Fees />} />
          <Route
            path="/account-settings"
            element={<AccountSettings />}
          />
        </Routes>

      </main>

    </div>
  );
}

// Main App
function App() {
  return (
    <BrowserRouter>

      <Routes>

        <Route
          path="/login"
          element={<Login />}
        />

        <Route
          path="/*"
          element={
            <ProtectedRoute>
              <Layout />
            </ProtectedRoute>
          }
        />

      </Routes>

    </BrowserRouter>
  );
}

export default App;
