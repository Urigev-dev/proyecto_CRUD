// src/App.jsx
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "./auth/AuthProvider";
import ProtectedRoute from "./auth/ProtectedRoute";

import Navbar from "./components/Navbar";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Profile from "./pages/Profile";
import Cursos from "./pages/Cursos";

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Navbar />

        <Routes>
          {/* Home: manda al catálogo público */}
          <Route path="/" element={<Navigate to="/cursos" replace />} />

          {/* Catálogo público de cursos */}
          <Route path="/cursos" element={<Cursos />} />

          {/* Pantalla de login/registro/reset */}
          <Route path="/login" element={<Login />} />

          {/* Dashboard privado (CRUD) */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />

          {/* Perfil privado */}
          <Route
            path="/perfil"
            element={
              <ProtectedRoute>
                <Profile />
              </ProtectedRoute>
            }
          />

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/cursos" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}