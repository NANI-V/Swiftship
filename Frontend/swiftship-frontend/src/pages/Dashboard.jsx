import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Dashboard() {

  const [data, setData] = useState({});
  const [shipments, setShipments] = useState([]);
  const [msg, setMsg] = useState("");

  const navigate = useNavigate();

  // 🔥 FETCH USER SHIPMENTS
  useEffect(() => {

    const fetchShipments = async () => {

      try {

        const token = localStorage.getItem("token");

        const res = await axios.get(
          "http://localhost:8989/shipment/my",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        setShipments(res.data);

      } catch (err) {
        console.error(err);
      }
    };

    fetchShipments();

  }, []);

  // 🔥 UPDATE SHIPMENT
  const update = async () => {

    try {

      const token = localStorage.getItem("token");

      await axios.put(
        `http://localhost:8989/shipment/update?trackingId=${data.id}&status=${data.status}&location=${data.location}`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setMsg("Shipment Updated Successfully ✅");

    } catch (err) {
      console.error(err);
      setMsg("Update Failed ❌");
    }
  };

  return (
    <div className="container mt-4">

      {/* HERO */}
      <div
        className="card border-0 shadow-lg p-4 mb-5"
        style={{
          borderRadius: "20px",
          background:
            "linear-gradient(135deg, #1e3a8a, #0f172a)",
          color: "white",
        }}
      >

        <div className="row align-items-center">

          <div className="col-md-8">

            <h1 className="fw-bold mb-3">
              👋 Welcome to SwiftShip
            </h1>

            <p className="lead mb-0">
              Manage and track shipments in real time.
            </p>
          </div>

          <div className="col-md-4 text-center mt-4 mt-md-0">

            <img
              src="https://cdn-icons-png.flaticon.com/512/1048/1048314.png"
              alt="truck"
              style={{
                width: "140px",
              }}
            />
          </div>
        </div>
      </div>

      {/* STATS */}
      <div className="row g-4 mb-5">

        <div className="col-md-3">
          <div className="card shadow border-0 text-center p-4">
            <h5>Total</h5>
            <h1>{shipments.length}</h1>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card shadow border-0 text-center p-4">
            <h5>Delivered</h5>
            <h1>
              {
                shipments.filter(
                  s => s.status === "DELIVERED"
                ).length
              }
            </h1>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card shadow border-0 text-center p-4">
            <h5>In Transit</h5>
            <h1>
              {
                shipments.filter(
                  s => s.status === "IN_TRANSIT"
                ).length
              }
            </h1>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card shadow border-0 text-center p-4">
            <h5>Pending</h5>
            <h1>
              {
                shipments.filter(
                  s => s.status !== "DELIVERED"
                ).length
              }
            </h1>
          </div>
        </div>
      </div>

      <div className="row">

        {/* UPDATE PANEL */}
        <div className="col-md-4">

          <div className="card shadow border-0 p-4">

            <h4 className="fw-bold mb-4">
              🚚 Update Shipment
            </h4>

            <input
              className="form-control mb-3"
              placeholder="Tracking ID"
              onChange={(e) =>
                setData({
                  ...data,
                  id: e.target.value
                })
              }
            />

            <select
              className="form-control mb-3"
              onChange={(e) =>
                setData({
                  ...data,
                  status: e.target.value
                })
              }
            >
              <option value="">
                Select Status
              </option>

              <option value="BOOKED">
                BOOKED
              </option>

              <option value="DISPATCHED">
                DISPATCHED
              </option>

              <option value="IN_TRANSIT">
                IN TRANSIT
              </option>

              <option value="OUT_FOR_DELIVERY">
                OUT FOR DELIVERY
              </option>

              <option value="DELIVERED">
                DELIVERED
              </option>
            </select>

            <input
              className="form-control mb-3"
              placeholder="Location"
              onChange={(e) =>
                setData({
                  ...data,
                  location: e.target.value
                })
              }
            />

            <button
              className="btn btn-warning w-100"
              onClick={update}
            >
              Update Shipment
            </button>

            <p className="text-center mt-3">
              {msg}
            </p>
          </div>
        </div>

        {/* SHIPMENT TABLE */}
        <div className="col-md-8">

          <div className="card shadow border-0 p-4">

            <div className="d-flex justify-content-between align-items-center mb-4">

              <h4 className="fw-bold">
                📦 Recent Shipments
              </h4>

              <button
                className="btn btn-primary"
                onClick={() => navigate("/book")}
              >
                ➕ Book Shipment
              </button>
            </div>

            <div className="table-responsive">

              <table className="table table-hover">

                <thead className="table-dark">
                  <tr>
                    <th>ID</th>
                    <th>Status</th>
                    <th>Route</th>
                    <th>Type</th>
                    <th>Track</th>
                  </tr>
                </thead>

                <tbody>

                  {shipments.map((s, i) => (

                    <tr key={i}>

                      <td>
                        {s.trackingId}
                      </td>

                      <td>
                        <span className="badge bg-info">
                          {s.status.replaceAll("_", " ")}
                        </span>
                      </td>

                      <td>
                        {s.source} → {s.destination}
                      </td>

                      <td>
                        {s.shippingType === "EXPRESS"
                          ? "⚡ EXPRESS"
                          : "📦 STANDARD"}
                      </td>

                      <td>

                        <button
                          className="btn btn-success btn-sm"
                          onClick={() =>
                            navigate(
                              `/track?id=${s.trackingId}`
                            )
                          }
                        >
                          Track
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;