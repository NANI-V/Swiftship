import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState, useEffect } from "react";

import MyShipments from "./pages/MyShipments"; // ✅ FIXED
import Navbar from "./components/Navbar";
import AdminNavbar from "./components/AdminNavbar";
import ProtectedRoute from "./components/ProtectedRoute";
import { getRole } from "./utils/auth";
import BookShipment from "./pages/BookShipment";

// pages
import Home from "./pages/Home";
import About from "./pages/About";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Track from "./pages/Track";
import Admin from "./pages/Admin";
import Dashboard from "./pages/Dashboard";

function App() {

  const [role, setRole] = useState(null);

  useEffect(() => {
    setRole(getRole());
  }, []);

  return (
    <BrowserRouter>

      {/* ✅ ROLE BASED NAVBAR */}
     {getRole() === "ADMIN"
  ? <AdminNavbar />
  : <Navbar />}

      <Routes>

        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/about" element={<About />} />

        {/* 🔐 USER SHIPMENTS */}
        <Route
          path="/my-shipments"
          element={
            <ProtectedRoute>
              <MyShipments />
            </ProtectedRoute>
          }
        />

        {/* 🔐 TRACK */}
        <Route
          path="/track"
          element={
            <ProtectedRoute>
              <Track />
            </ProtectedRoute>
          }
        />

        

        {/* 🔐 ADMIN */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute roleRequired="ADMIN">
              <Admin />
            </ProtectedRoute>
          }
        />

        {/* OPTIONAL */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        {/* 🔐 BOOK */}
        <Route
          path="/book"
          element={
            <ProtectedRoute>
              <BookShipment />
            </ProtectedRoute>
          }
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;