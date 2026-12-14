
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
  Settings,
  Menu,
  X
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

// Protect Pages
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
    <div className="w-full min-w-0 overflow-x-hidden p-4 sm:p-6 lg:p-8 bg-gray-100 min-h-screen">

      <div>
        <h1 className="text-3xl font-bold text-gray-800">
          Dashboard
        </h1>

        <p className="text-gray-500 mt-2">
          Welcome to School Management System
        </p>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mt-8">

        {cards.map((card) => {
          const Icon = card.icon;

          return (
            <div
              key={card.title}
              className="bg-white p-5 sm:p-6 rounded-xl shadow-sm flex items-center justify-between gap-3 hover:shadow-md transition min-w-0"
            >
              <div className="min-w-0">
                <p className="text-gray-500 break-words">
                  {card.title}
                </p>

                <h2 className="text-3xl font-bold mt-2 text-gray-800">
                  {loading ? "..." : card.value}
                </h2>
              </div>

              <div className={`p-3 sm:p-4 rounded-full shrink-0 ${card.color}`}>
                <Icon size={28} />
              </div>
            </div>
          );
        })}

      </div>

      {error && (
        <p className="text-red-600 mt-4 break-words">
          Dashboard Error: {error}
        </p>
      )}

      {/* Chart and Activities */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 sm:gap-6 mt-8">

        {/* Monthly Chart */}
        <div className="bg-white p-4 sm:p-6 rounded-xl shadow-sm min-w-0">

          <div className="flex items-center gap-3 mb-6">
            <BarChart3 size={25} className="text-blue-600 shrink-0" />

            <h2 className="text-lg sm:text-xl font-bold text-gray-800">
              Monthly Student Overview
            </h2>
          </div>

          <div className="flex items-end justify-around h-64 border-b border-l border-gray-200 px-1 sm:px-3">

            {monthlyData.map((item) => (
              <div
                key={item.month}
                className="flex flex-col items-center gap-2 min-w-0"
              >
                <span className="text-xs sm:text-sm text-gray-500">
                  {item.students}
                </span>

                <div
                  className="w-6 sm:w-10 md:w-12 bg-blue-500 rounded-t-lg hover:bg-blue-700 transition"
                  style={{
                    height: `${item.students * 2}px`
                  }}
                />

                <span className="text-xs sm:text-sm text-gray-500">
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
        <div className="bg-white p-4 sm:p-6 rounded-xl shadow-sm min-w-0">

          <div className="flex items-center gap-3 mb-6">
            <Activity size={25} className="text-blue-600 shrink-0" />

            <h2 className="text-lg sm:text-xl font-bold text-gray-800">
              Recent Activities
            </h2>
          </div>

          <div className="space-y-6">

            {activities.map((item, index) => {
              const Icon = item.icon;

              return (
                <div
                  key={index}
                  className="flex items-start gap-3 sm:gap-4 border-b border-gray-100 pb-5 last:border-0 min-w-0"
                >
                  <div className="bg-blue-100 text-blue-600 p-3 rounded-full shrink-0">
                    <Icon size={22} />
                  </div>

                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-gray-800 break-words">
                      {item.title}
                    </h3>

                    <p className="text-sm text-gray-500 mt-1 break-words">
                      {item.detail}
                    </p>

                    <span className="text-xs text-gray-400 mt-2 block">
                      {item.time}
                    </span>
                  </div>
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
  const [sidebarOpen, setSidebarOpen] = useState(false);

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
    <div className="flex min-h-screen w-full overflow-x-hidden bg-gray-100">

      {/* Mobile Overlay */}
      {sidebarOpen && (
        <button
          type="button"
          aria-label="Close sidebar"
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-40 bg-black/50 md:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 bg-blue-950 text-white p-5 flex flex-col overflow-y-auto shrink-0 transform transition-transform duration-300 md:static md:translate-x-0 md:min-h-screen ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >

        <div className="flex items-center justify-between mb-10">
          <h1 className="text-2xl font-bold">
            School Admin
          </h1>

          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="md:hidden p-2 rounded-lg hover:bg-blue-900"
            aria-label="Close menu"
          >
            <X size={24} />
          </button>
        </div>

        <nav className="space-y-3 flex-1">

          {menu.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.name}
                to={item.path}
                end={item.path === "/"}
                onClick={() => setSidebarOpen(false)}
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

      {/* Main Content */}
      <main className="flex-1 min-w-0 w-full">

        {/* Mobile Header */}
        <div className="md:hidden flex items-center gap-4 p-4 bg-white shadow-sm sticky top-0 z-30">

          <button
            type="button"
            onClick={() => setSidebarOpen(true)}
            className="p-2 rounded-lg bg-blue-950 text-white"
            aria-label="Open menu"
          >
            <Menu size={24} />
          </button>

          <h2 className="text-lg font-bold text-gray-800">
            School Admin
          </h2>

        </div>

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

