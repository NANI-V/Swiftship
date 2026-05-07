import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Home() {

  const [trackingId, setTrackingId] = useState("");

  const navigate = useNavigate();

  const trackShipment = () => {

    if (!trackingId) {
      alert("Enter Tracking ID");
      return;
    }

    navigate(`/track?id=${trackingId}`);
  };

  return (
    <div>

      {/* HERO SECTION */}
      <div
        className="text-white d-flex align-items-center"
        style={{
          minHeight: "92vh",
          background:
            "linear-gradient(135deg, #0f172a, #1e40af)",
        }}
      >
        <div className="container">

          <div className="row align-items-center">

            {/* LEFT */}
            <div className="col-md-6">

              <h1
                className="fw-bold mb-4"
                style={{ fontSize: "60px" }}
              >
                🚚 SwiftShip
              </h1>

              <h3 className="mb-3">
                Fast & Real-Time Shipment Tracking
              </h3>

              <p className="lead mb-4">
                Book shipments, track deliveries live on maps,
                and receive instant shipment updates.
              </p>

              <div className="d-flex flex-wrap gap-2">

  {!localStorage.getItem("token") ? (
    <>

      <button
        className="btn btn-warning btn-lg fw-bold"
        onClick={() => navigate("/register")}
      >
        Get Started
      </button>

      <button
        className="btn btn-outline-light btn-lg"
        onClick={() => navigate("/login")}
      >
        Login
      </button>

    </>
  ) : (
    <>

      <button
        className="btn btn-warning btn-lg fw-bold"
        onClick={() => navigate("/book")}
      >
        📦 Book Shipment
      </button>

      <button
        className="btn btn-outline-light btn-lg"
        onClick={() => navigate("/track")}
      >
        🔍 Track Shipment
      </button>

    </>
  )}
</div>
            </div>

            {/* RIGHT */}
            <div className="col-md-6 text-center mt-5 mt-md-0">

              <img
                src="https://cdn-icons-png.flaticon.com/512/1048/1048314.png"
                alt="truck"
                style={{
                  width: "85%",
                  maxWidth: "420px",
                }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* TRACK BOX */}
      <div className="container">

        <div
          className="card shadow-lg border-0 p-4"
          style={{
            marginTop: "-60px",
            borderRadius: "20px",
          }}
        >

          <h3 className="fw-bold mb-3 text-center">
            📦 Track Your Shipment
          </h3>

          <div className="d-flex flex-wrap gap-2 justify-content-center">

            <input
              type="text"
              className="form-control"
              placeholder="Enter Tracking ID"
              style={{ maxWidth: "500px" }}
              value={trackingId}
              onChange={(e) => setTrackingId(e.target.value)}
            />

            <button
              className="btn btn-primary px-4"
              onClick={trackShipment}
            >
              Track
            </button>
          </div>
        </div>
      </div>

      {/* FEATURES */}
      <div className="container py-5">

        <div className="text-center mb-5">

          <h2 className="fw-bold">
            Why Choose SwiftShip?
          </h2>

          <p className="text-muted">
            Modern logistics & shipment tracking platform.
          </p>
        </div>

        <div className="row g-4">

          {/* FEATURE 1 */}
          <div className="col-md-4">

            <div className="card border-0 shadow h-100 p-4 text-center">

              <div style={{ fontSize: "55px" }}>
                📍
              </div>

              <h4 className="fw-bold mt-3">
                Live Tracking
              </h4>

              <p className="text-muted">
                Track shipments live with real-road maps.
              </p>
            </div>
          </div>

          {/* FEATURE 2 */}
          <div className="col-md-4">

            <div className="card border-0 shadow h-100 p-4 text-center">

              <div style={{ fontSize: "55px" }}>
                ⚡
              </div>

              <h4 className="fw-bold mt-3">
                Express Delivery
              </h4>

              <p className="text-muted">
                Faster deliveries with express shipping.
              </p>
            </div>
          </div>

          {/* FEATURE 3 */}
          <div className="col-md-4">

            <div className="card border-0 shadow h-100 p-4 text-center">

              <div style={{ fontSize: "55px" }}>
                🔔
              </div>

              <h4 className="fw-bold mt-3">
                Real-Time Updates
              </h4>

              <p className="text-muted">
                Get instant shipment notifications.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* STATS */}
      <div
        className="py-5 text-white"
        style={{ background: "#0f172a" }}
      >
        <div className="container">

          <div className="row text-center">

            <div className="col-md-3">
              <h1 className="fw-bold">500+</h1>
              <p>Shipments Delivered</p>
            </div>

            <div className="col-md-3">
              <h1 className="fw-bold">100+</h1>
              <p>Cities Covered</p>
            </div>

            <div className="col-md-3">
              <h1 className="fw-bold">24/7</h1>
              <p>Tracking Support</p>
            </div>

            <div className="col-md-3">
              <h1 className="fw-bold">99%</h1>
              <p>Delivery Success</p>
            </div>
          </div>
        </div>
      </div>

      {/* FOOTER */}
      <div className="bg-light text-center py-4">

        <h5 className="fw-bold mb-1">
          SwiftShip Logistics
        </h5>

        <p className="text-muted mb-0">
          Real-Time Shipment Tracking Platform
        </p>
      </div>

    </div>
  );
}

export default Home;