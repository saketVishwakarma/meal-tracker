import { Routes, Route, Navigate } from "react-router-dom";
import { useAuth } from "./context/AuthContext";

import NavBar from "./components/NavBar";
import DailyTracker from "./pages/DailyTracker";
import WeeklyDashboard from "./pages/WeeklyDashboard";
import MealsLibrary from "./pages/MealsLibrary";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import CalendarPage from "./pages/CalendarPage";

export default function App() {
  const { auth } = useAuth();

  return (
    <>
      <NavBar />

      <Routes>
        <Route path="/" element={<Navigate to="/calendar" />} />

        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />

        <Route path="/calendar" element={<CalendarPage />} />
        <Route path="/day/:date" element={<DailyTracker />} />

        <Route
          path="/weekly"
          element={
            auth ? (
              <WeeklyDashboard />
            ) : (
              <Navigate to="/login" state={{ from: "/weekly" }} />
            )
          }
        />

        <Route
          path="/meals"
          element={
            auth ? (
              <MealsLibrary />
            ) : (
              <Navigate to="/login" state={{ from: "/meals" }} />
            )
          }
        />
      </Routes>
    </>
  );
}
