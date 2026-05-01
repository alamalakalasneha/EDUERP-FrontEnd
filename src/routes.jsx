import { createBrowserRouter, Navigate } from "react-router";

// Auth Components
import { LoginScreen } from "./components/LoginScreen";
import { ForgotPasswordScreen } from "./components/ForgotPasswordScreen";
import { CreateAccountScreen } from "./components/CreateAccountScreen";

// Layout Dashboards
import { StudentDashboard } from "./components/StudentDashboard";
import { AdminDashboard } from "./components/AdminDashboard";
import { FacultyDashboard } from "./components/FacultyDashboard";

// Student Pages
import { DashboardPage } from "./pages/DashboardPage";
import { AttendancePage } from "./pages/AttendancePage";
import { AssignmentsPage } from "./pages/AssignmentsPage";
import { MarksPage } from "./pages/MarksPage";
import { FeesPage } from "./pages/FeesPage";
import { TimetablePage } from "./pages/TimetablePage";
import { NoticesPage } from "./pages/NoticesPage";
import { ProfilePage } from "./pages/ProfilePage";
import { MessagesPage } from "./pages/MessagesPage";

// Admin Pages
import { AdminDashboardPage } from "./pages/admin/AdminDashboardPage";
import { StudentsManagementPage } from "./pages/admin/StudentsManagementPage";
import { FacultyManagementPage } from "./pages/admin/FacultyManagementPage";
import { CoursesManagementPage } from "./pages/admin/CoursesManagementPage";
import { DepartmentsPage } from "./pages/admin/DepartmentsPage";
import { ExaminationsPage } from "./pages/admin/ExaminationsPage";
import { FeesManagementPage } from "./pages/admin/FeesManagementPage";
import { ReportsPage } from "./pages/admin/ReportsPage";
import { SettingsPage } from "./pages/admin/SettingsPage";

// Faculty Pages
import { FacultyDashboardPage } from "./pages/faculty/FacultyDashboardPage";
import { MyCoursesPage } from "./pages/faculty/MyCoursesPage";
import { AddCoursePage } from "./pages/faculty/AddCoursePage"; 
import { AttendanceManagementPage } from "./pages/faculty/AttendanceManagementPage";
import { AssignmentsGradingPage } from "./pages/faculty/AssignmentsGradingPage";
import { StudentsPage } from "./pages/faculty/StudentsPage";

// Using 'as' to avoid conflict with Student Pages imported above
import { TimetablePage as FacultyTimetablePage } from "./pages/faculty/TimetablePage";
import { NoticesPage as FacultyNoticesPage } from "./pages/faculty/NoticesPage";
import { ProfilePage as FacultyProfilePage } from "./pages/faculty/ProfilePage";

export const router = createBrowserRouter([
  {
    path: "/login",
    element: <LoginScreen />,
  },
  {
    path: "/forgot-password",
    element: <ForgotPasswordScreen />,
  },
  {
    path: "/create-account",
    element: <CreateAccountScreen />,
  },
  {
    path: "/",
    element: <Navigate to="/login" replace />,
  },
  {
    path: "/student",
    element: <StudentDashboard />,
    children: [
      { index: true, element: <DashboardPage /> },
      { path: "attendance", element: <AttendancePage /> },
      { path: "assignments", element: <AssignmentsPage /> },
      { path: "marks", element: <MarksPage /> },
      { path: "fees", element: <FeesPage /> },
      { path: "timetable", element: <TimetablePage /> },
      { path: "notices", element: <NoticesPage /> },
      { path: "messages", element: <MessagesPage /> },
      { path: "profile", element: <ProfilePage /> },
    ],
  },
  {
    path: "/admin",
    element: <AdminDashboard />,
    children: [
      { index: true, element: <AdminDashboardPage /> },
      { path: "students", element: <StudentsManagementPage /> },
      { path: "faculty", element: <FacultyManagementPage /> },
      { path: "courses", element: <CoursesManagementPage /> },
      { path: "departments", element: <DepartmentsPage /> },
      { path: "examinations", element: <ExaminationsPage /> },
      { path: "fees", element: <FeesManagementPage /> },
      { path: "reports", element: <ReportsPage /> },
      { path: "settings", element: <SettingsPage /> },
    ],
  },
  {
    path: "/faculty",
    element: <FacultyDashboard />,
    children: [
      { index: true, element: <FacultyDashboardPage /> },
      { path: "mycourses", element: <MyCoursesPage /> },
      { path: "add-course", element: <AddCoursePage /> },
      { path: "attendance", element: <AttendanceManagementPage /> },
      { path: "assignments", element: <AssignmentsGradingPage /> },
      { path: "students", element: <StudentsPage /> },
      { path: "timetable", element: <FacultyTimetablePage /> },
      { path: "notices", element: <FacultyNoticesPage /> },
      { path: "profile", element: <FacultyProfilePage /> },
    ],
  },
]);