import {
  Link,
  useLocation,
} from "react-router-dom";

import { getRole } from "../utils/auth";

function AdminNavbar() {

  const location = useLocation();

  const role = getRole();

  // ✅ ONLY ADMIN
  if (
    role !== "ADMIN" ||
    !location.pathname.startsWith("/admin")
  ) {
    return null;
  }

  const logout = () => {

    localStorage.removeItem("token");

    window.location.href = "/login";
  };

  return (
    <nav
      className="navbar navbar-expand-lg navbar-dark shadow-sm py-3"
      style={{
        background:
          "linear-gradient(135deg, #0f172a, #1e3a8a)",
      }}
    >

      <div className="container-fluid px-4">

        {/* LOGO */}
        <Link
          to="/admin"
          className="navbar-brand fw-bold fs-3"
          style={{
            letterSpacing: "1px",
          }}
        >
          🛠 SwiftShip Admin
        </Link>

        {/* MOBILE BUTTON */}
        <button
          className="navbar-toggler border-0"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#adminNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* NAV CONTENT */}
        <div
          className="collapse navbar-collapse"
          id="adminNav"
        >

          <div className="ms-auto d-flex gap-3 align-items-center flex-wrap">

            {/* DASHBOARD */}
            <Link
              className={`nav-link text-white fw-semibold ${
                location.pathname === "/admin"
                  ? "border-bottom border-2"
                  : ""
              }`}
              to="/admin"
            >
              Dashboard
            </Link>

            {/* TRACK */}
            <Link
              className="nav-link text-white fw-semibold"
              to="/track"
            >
              Track
            </Link>

            {/* ABOUT */}
            <Link
              className="nav-link text-white fw-semibold"
              to="/about"
            >
              About
            </Link>

            {/* LOGOUT */}
            <button
              className="btn btn-danger px-4"
              onClick={logout}
              style={{
                borderRadius: "10px",
              }}
            >
              Logout
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default AdminNavbar;