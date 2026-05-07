import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function MyShipments() {

  const [data, setData] = useState([]);
  const navigate = useNavigate();

  // 🔥 FETCH FUNCTION
  const fetchData = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await axios.get(
        "http://localhost:8989/shipment/my",
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Cache-Control": "no-cache",
          },
        }
      );

      console.log("My Shipments:", res.data); // debug

      setData(res.data);

    } catch (err) {
      console.error("Error fetching shipments:", err);
    }
  };

  // 🔥 LOAD ON PAGE OPEN
  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div className="container mt-4">

      {/* HEADER */}
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h3>📦 My Shipments</h3>

        <button className="btn btn-sm btn-primary" onClick={fetchData}>
          🔄 Refresh
        </button>
      </div>

      {/* TABLE */}
      <table className="table table-hover shadow-sm">
        <thead className="table-dark">
          <tr>
            <th>Tracking ID</th>
            <th>Status</th>
            <th>Route</th>
            <th>ETA</th>
          </tr>
        </thead>

        <tbody>
          {data.length === 0 ? (
            <tr>
              <td colSpan="4" className="text-center text-muted">
                No shipments found 📦
              </td>
            </tr>
          ) : (
            data.map((s, i) => (
              <tr
                key={i}
                style={{ cursor: "pointer" }}
                onClick={() => navigate(`/track?id=${s.trackingId}`)}
              >
                <td>{s.trackingId}</td>

                <td>
                  <span className={`badge ${
                    s.status === "DELIVERED"
                      ? "bg-success"
                      : s.status === "OUT_FOR_DELIVERY"
                      ? "bg-primary"
                      : s.status === "IN_TRANSIT"
                      ? "bg-warning text-dark"
                      : s.status === "DISPATCHED"
                      ? "bg-info text-dark"
                      : "bg-secondary"
                  }`}>
                    {s.status.replaceAll("_", " ")}
                  </span>
                </td>

                <td>{s.source} → {s.destination}</td>

                <td>
                  {s.estimatedDelivery
                    ? new Date(s.estimatedDelivery).toLocaleDateString()
                    : "N/A"}
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>

    </div>
  );
}

export default MyShipments;