import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import LoginPage from "../pages/LoginPage";
import DashboardPage from "../pages/DashboardPage";
import ClassPage from "../pages/ClassPage";
import PrivateRoute from "./PrivateRoute";
import RegisterPage from "../pages/RegisterPage";

export default function AppRoutes() {
  return (

    <Router>
      <Routes>
        <Route path="/" element={<Navigate to="/login" />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/class/:id" element={<ClassPage />} />
        <Route path="/register" element={<RegisterPage />} />       
        <Route
          path="/dashboard"
          element={
            <PrivateRoute>
              <DashboardPage />
            </PrivateRoute>
          }
        />
      </Routes>
    </Router>
  );
}