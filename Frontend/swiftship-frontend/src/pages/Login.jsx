import { useState } from "react";
import axios from "axios";
import {
  useNavigate,
  Link,
} from "react-router-dom";

function Login() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  // ✅ LOGIN
  const login = async () => {

    try {

      setLoading(true);
      setMsg("");

      const res = await axios.post(
        "http://localhost:8989/auth/login",
        {
          email,
          password,
        }
      );

      console.log("RESPONSE:", res.data);

      // ❌ LOGIN ERRORS
      if (
        res.data === "User not found" ||
        res.data === "Invalid Password"
      ) {
        setMsg(res.data);
        setLoading(false);
        return;
      }

      // ✅ SAVE TOKEN
      localStorage.setItem("token", res.data);

      // ✅ DECODE JWT
      const payload = JSON.parse(
        atob(res.data.split(".")[1])
      );

      const role = payload.role;

      // ✅ REDIRECT
      if (role === "ADMIN") {
        navigate("/admin");
      } else {
        navigate("/book");
      }

    } catch (err) {

      console.error(err);

      setMsg("Login Failed ❌");

    } finally {

      setLoading(false);
    }
  };

  return (
    <div
      className="d-flex justify-content-center align-items-center"
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(135deg, #0f172a, #1e3a8a)",
      }}
    >

      {/* LOGIN CARD */}
      <div
        className="card border-0 shadow-lg overflow-hidden"
        style={{
          width: "100%",
          maxWidth: "950px",
          borderRadius: "25px",
        }}
      >

        <div className="row g-0">

          {/* LEFT SIDE */}
          <div
            className="col-md-6 text-white d-flex flex-column justify-content-center align-items-center p-5"
            style={{
              background:
                "linear-gradient(135deg, #1e40af, #0f172a)",
            }}
          >

            <img
              src="https://cdn-icons-png.flaticon.com/512/1048/1048314.png"
              alt="truck"
              style={{
                width: "170px",
              }}
            />

            <h1 className="fw-bold mt-4">
              🚚 SwiftShip
            </h1>

            <p
              className="text-center mt-3"
              style={{
                maxWidth: "320px",
                opacity: 0.9,
              }}
            >
              Real-Time Shipment Tracking &
              Smart Logistics Platform
            </p>
          </div>

          {/* RIGHT SIDE */}
          <div className="col-md-6 p-5">

            <div className="text-center mb-4">

              <h2 className="fw-bold">
                Welcome Back 👋
              </h2>

              <p className="text-muted">
                Login to continue tracking shipments
              </p>
            </div>

            {/* EMAIL */}
            <div className="mb-3">

              <label className="form-label fw-semibold">
                Email Address
              </label>

              <input
                type="email"
                className="form-control form-control-lg"
                placeholder="Enter your email"
                value={email}
                onChange={(e) =>
                  setEmail(e.target.value)
                }
              />
            </div>

            {/* PASSWORD */}
            <div className="mb-3">

              <label className="form-label fw-semibold">
                Password
              </label>

              <input
                type="password"
                className="form-control form-control-lg"
                placeholder="Enter your password"
                value={password}
                onChange={(e) =>
                  setPassword(e.target.value)
                }
              />
            </div>

            {/* ERROR */}
            {msg && (
              <div className="alert alert-danger py-2">
                {msg}
              </div>
            )}

            {/* BUTTON */}
            <button
              className="btn btn-primary btn-lg w-100 fw-bold mt-2"
              onClick={login}
              disabled={loading}
            >
              {loading
                ? "Logging in..."
                : "Login"}
            </button>

            {/* REGISTER */}
            <p className="text-center mt-4">

              Don't have an account?

              <Link
                to="/register"
                className="fw-bold text-decoration-none ms-1"
              >
                Register
              </Link>
            </p>

            {/* QUICK INFO */}
            <div className="mt-4 text-center text-muted">

              <small>
                Secure Login • JWT Authentication
              </small>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;