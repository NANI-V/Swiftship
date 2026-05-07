import { Link, useLocation } from "react-router-dom";
import { getRole } from "../utils/auth";

function Navbar() {

  const role = getRole();

  const location = useLocation();

  // ✅ HIDE NAVBAR ON LOGIN/REGISTER
  if (
    location.pathname === "/login" ||
    location.pathname === "/register"
  ) {
    return null;
  }

  const logout = () => {

    localStorage.removeItem("token");

    window.location.href = "/login";
  };

  return (
    <nav
      className="navbar navbar-expand-lg navbar-dark px-4 shadow"
      style={{
        background:
          "linear-gradient(135deg, #0f172a, #1e40af)",
      }}
    >

      <div className="container-fluid">

        {/* LOGO */}
        <Link
          className="navbar-brand fw-bold fs-3"
          to="/"
        >
          🚚 SwiftShip
        </Link>

        {/* MOBILE BUTTON */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#nav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* NAV ITEMS */}
        <div
          className="collapse navbar-collapse"
          id="nav"
        >

          <div className="ms-auto d-flex gap-2 flex-wrap">

            {/* ABOUT FOR EVERYONE */}
            <Link
              className="btn btn-light"
              to="/about"
            >
              About
            </Link>

            {/* NOT LOGGED IN */}
            {!role && location.pathname !== "/" && (
              <>
                <Link
                  className="btn btn-light"
                  to="/register"
                >
                  Register
                </Link>

                <Link
                  className="btn btn-warning"
                  to="/login"
                >
                  Login
                </Link>
              </>
            )}

            {/* USER */}
            {role === "USER" && (
              <>
                <Link
                  className="btn btn-light"
                  to="/book"
                >
                  Book
                </Link>

                <Link
                  className="btn btn-light"
                  to="/my-shipments"
                >
                  My Shipments
                </Link>

                <Link
                  className="btn btn-light"
                  to="/track"
                >
                  Track
                </Link>

                <button
                  className="btn btn-danger"
                  onClick={logout}
                >
                  Logout
                </button>
              </>
            )}

            {/* ADMIN */}
            {role === "ADMIN" && (
              <>
                <Link
                  className="btn btn-light"
                  to="/admin"
                >
                  Admin Dashboard
                </Link>

                <Link
                  className="btn btn-light"
                  to="/track"
                >
                  Track
                </Link>

                <button
                  className="btn btn-danger"
                  onClick={logout}
                >
                  Logout
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;