function About() {

  return (
    <div>

      {/* HERO SECTION */}
      <div
        className="text-white d-flex align-items-center"
        style={{
          minHeight: "45vh",
          background:
            "linear-gradient(135deg, #0f172a, #1e40af)",
        }}
      >
        <div className="container text-center">

          <h1
            className="fw-bold mb-3"
            style={{ fontSize: "55px" }}
          >
            About SwiftShip 🚚
          </h1>

          <p className="lead">
            Smart logistics & real-time shipment tracking platform.
          </p>
        </div>
      </div>

      {/* ABOUT SECTION */}
      <div className="container py-5">

        <div className="row align-items-center g-5">

          {/* IMAGE */}
          <div className="col-md-6 text-center">

            <img
              src="https://cdn-icons-png.flaticon.com/512/1048/1048314.png"
              alt="truck"
              style={{
                width: "80%",
                maxWidth: "420px",
              }}
            />
          </div>

          {/* CONTENT */}
          <div className="col-md-6">

            <h2 className="fw-bold mb-4">
              Who We Are
            </h2>

            <p className="text-muted fs-5">
              SwiftShip is a modern logistics and courier
              tracking platform designed to provide real-time
              shipment tracking, fast delivery services, and
              seamless logistics management.
            </p>

            <p className="text-muted fs-5">
              Users can book shipments, track live delivery
              routes on maps, monitor delivery status, and
              receive shipment updates instantly.
            </p>
          </div>
        </div>
      </div>

      {/* FEATURES */}
      <div className="bg-light py-5">

        <div className="container">

          <div className="text-center mb-5">

            <h2 className="fw-bold">
              Our Features
            </h2>

            <p className="text-muted">
              Everything you need for shipment management.
            </p>
          </div>

          <div className="row g-4">

            <div className="col-md-4">

              <div className="card border-0 shadow p-4 text-center h-100">

                <div style={{ fontSize: "55px" }}>
                  📍
                </div>

                <h4 className="fw-bold mt-3">
                  Live Tracking
                </h4>

                <p className="text-muted">
                  Track shipments in real time with live maps.
                </p>
              </div>
            </div>

            <div className="col-md-4">

              <div className="card border-0 shadow p-4 text-center h-100">

                <div style={{ fontSize: "55px" }}>
                  ⚡
                </div>

                <h4 className="fw-bold mt-3">
                  Express Delivery
                </h4>

                <p className="text-muted">
                  Faster shipment delivery with express service.
                </p>
              </div>
            </div>

            <div className="col-md-4">

              <div className="card border-0 shadow p-4 text-center h-100">

                <div style={{ fontSize: "55px" }}>
                  🔔
                </div>

                <h4 className="fw-bold mt-3">
                  Instant Updates
                </h4>

                <p className="text-muted">
                  Receive shipment notifications instantly.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* FOOTER */}
      <div
        className="text-center text-white py-4"
        style={{ background: "#0f172a" }}
      >

        <h5 className="fw-bold">
          SwiftShip Logistics
        </h5>

        <p className="mb-0">
          Real-Time Shipment Tracking Platform
        </p>
      </div>
    </div>
  );
}

export default About;