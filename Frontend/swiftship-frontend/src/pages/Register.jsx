import { useState } from "react";
import axios from "axios";
import {
  useNavigate,
  Link,
} from "react-router-dom";

function Register() {

  const [user, setUser] = useState({
    name: "",
    email: "",
    password: "",
    role: "USER",
  });

  const [msg, setMsg] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  // ✅ REGISTER
  const register = async () => {

    try {

      setLoading(true);
      setMsg("");

      const response = await axios.post(
        "http://localhost:8989/auth/register",
        user
      );

      // ❌ EMAIL EXISTS
      if (
        response.data ===
        "Email already exists"
      ) {
        setMsg("Email already exists ❌");
        setLoading(false);
        return;
      }

      // ✅ SUCCESS
      setMsg("Registered Successfully ✅");

      setTimeout(() => {
        navigate("/login");
      }, 1500);

    } catch (err) {

      console.error(err);

      setMsg("Registration Failed ❌");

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
          "linear-gradient(135deg, #1e3a8a, #0f172a)",
      }}
    >

      {/* CARD */}
      <div
        className="card border-0 shadow-lg overflow-hidden"
        style={{
          width: "100%",
          maxWidth: "1000px",
          borderRadius: "25px",
        }}
      >

        <div className="row g-0">

          {/* LEFT SIDE */}
          <div
            className="col-md-6 text-white d-flex flex-column justify-content-center align-items-center p-5"
            style={{
              background:
                "linear-gradient(135deg, #0f172a, #1e40af)",
            }}
          >

            <img
              src="https://cdn-icons-png.flaticon.com/512/1048/1048314.png"
              alt="truck"
              style={{
                width: "180px",
              }}
            />

            <h1 className="fw-bold mt-4">
              🚚 SwiftShip
            </h1>

            <p
              className="text-center mt-3"
              style={{
                maxWidth: "330px",
                opacity: 0.9,
              }}
            >
              Create your account and start
              tracking shipments in real time.
            </p>
          </div>

          {/* RIGHT SIDE */}
          <div className="col-md-6 p-5">

            <div className="text-center mb-4">

              <h2 className="fw-bold">
                Create Account ✨
              </h2>

              <p className="text-muted">
                Join SwiftShip today
              </p>
            </div>

            {/* NAME */}
            <div className="mb-3">

              <label className="form-label fw-semibold">
                Full Name
              </label>

              <input
                type="text"
                className="form-control form-control-lg"
                placeholder="Enter your name"
                value={user.name}
                onChange={(e) =>
                  setUser({
                    ...user,
                    name: e.target.value,
                  })
                }
              />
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
                value={user.email}
                onChange={(e) =>
                  setUser({
                    ...user,
                    email: e.target.value,
                  })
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
                placeholder="Create password"
                value={user.password}
                onChange={(e) =>
                  setUser({
                    ...user,
                    password: e.target.value,
                  })
                }
              />
            </div>

            {/* MESSAGE */}
            {msg && (
              <div
                className={`alert ${
                  msg.includes("Successfully")
                    ? "alert-success"
                    : "alert-danger"
                } py-2`}
              >
                {msg}
              </div>
            )}

            {/* BUTTON */}
            <button
              className="btn btn-success btn-lg w-100 fw-bold mt-2"
              onClick={register}
              disabled={loading}
            >
              {loading
                ? "Creating Account..."
                : "Register"}
            </button>

            {/* LOGIN LINK */}
            <p className="text-center mt-4">

              Already have an account?

              <Link
                to="/login"
                className="fw-bold text-decoration-none ms-1"
              >
                Login
              </Link>
            </p>

            {/* FOOTER */}
            <div className="mt-4 text-center text-muted">

              <small>
                Secure Registration • JWT Authentication
              </small>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Register;