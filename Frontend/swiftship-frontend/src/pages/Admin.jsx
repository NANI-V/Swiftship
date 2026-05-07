import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { Client } from "@stomp/stompjs";

function Admin() {

  const [selectedId, setSelectedId] = useState("");
  const [trackingId, setTrackingId] = useState("");
  const [status, setStatus] = useState("");
  const [location, setLocation] = useState("");
  const [msg, setMsg] = useState("");

  const navigate = useNavigate();
  const [shipments, setShipments] = useState([]);

  // 🔥 WebSocket (REAL-TIME)
  useEffect(() => {
    const client = new Client({
      brokerURL: "ws://localhost:8989/ws",
      reconnectDelay: 5000,

      onConnect: () => {
        console.log("✅ Connected to WebSocket");

        client.subscribe("/topic/orders", (message) => {
          const newOrder = JSON.parse(message.body);

          setShipments(prev => {
            const exists = prev.some(s => s.trackingId === newOrder.trackingId);
            if (exists) return prev;
            return [newOrder, ...prev];
          });
        });
      }
    });

    client.activate();
    return () => client.deactivate();
  }, []);

  // 🔥 Fetch shipments
  useEffect(() => {
    const fetchShipments = async () => {
      try {
        const token = localStorage.getItem("token");

        const res = await axios.get(
          "http://localhost:8989/shipment/all",
          {
            headers: { Authorization: `Bearer ${token}` }
          }
        );

        setShipments(res.data);
      } catch (err) {
        console.error(err);
      }
    };

    fetchShipments();
  }, []);

  // 🌍 Geocode
  const geocode = async (place) => {
    try {
      const res = await axios.get(
        "https://nominatim.openstreetmap.org/search",
        {
          params: {
            format: "json",
            q: `${place}, India`,
            limit: 1,
          },
        }
      );

      if (res.data.length > 0) {
        return {
          lat: parseFloat(res.data[0].lat),
          lng: parseFloat(res.data[0].lon),
        };
      }

      return { lat: null, lng: null };
    } catch (err) {
      console.error("Geocode error:", err);
      return { lat: null, lng: null };
    }
  };

  // 🔥 UPDATE SHIPMENT
  const updateShipment = async () => {
    try {
      const token = localStorage.getItem("token");

      // ✅ VALIDATIONS
      if (!trackingId) {
        setMsg("Select a shipment ❌");
        return;
      }

      if (!status) {
        setMsg("Select status ❌");
        return;
      }

      if (!location) {
        setMsg("Enter location ❌");
        return;
      }

      const coords = await geocode(location);

      if (!coords.lat || !coords.lng) {
        setMsg("Invalid location ❌");
        return;
      }

      await axios({
        method: "PUT",
        url: "http://localhost:8989/shipment/update",
        params: {
          trackingId,
          status,
          location,
          latitude: coords.lat,
          longitude: coords.lng,
        },
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setMsg("Updated Successfully ✅");

      const res = await axios.get(
        "http://localhost:8989/shipment/all",
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      setShipments(res.data);

      // ✅ DO NOT CLEAR trackingId
      setStatus("");
      setLocation("");

    } catch (err) {
      console.error(err);
      setMsg("Update Failed ❌");
    }
  };

  // 🔥 DELETE
  const deleteShipment = async (trackingId) => {
    try {
      const token = localStorage.getItem("token");

      if (!window.confirm("Are you sure?")) return;

      await axios.delete(
        `http://localhost:8989/shipment/delete/${trackingId}`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      setShipments(prev =>
        prev.filter(s => s.trackingId !== trackingId)
      );

    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="card p-4 shadow-lg border-0">

      <h2 className="text-center mb-4 fw-bold">🚀 Admin Dashboard</h2>

      {/* 📊 STATS */}
      <div className="row mb-4">
        <div className="col-md-3"><div className="card p-3 text-center"><h5>Total</h5><h3>{shipments.length}</h3></div></div>
        <div className="col-md-3"><div className="card p-3 text-center"><h5>Delivered</h5><h3>{shipments.filter(s => s.status === "DELIVERED").length}</h3></div></div>
        <div className="col-md-3"><div className="card p-3 text-center"><h5>In Transit</h5><h3>{shipments.filter(s => s.status === "IN_TRANSIT").length}</h3></div></div>
        <div className="col-md-3"><div className="card p-3 text-center"><h5>Pending</h5><h3>{shipments.filter(s => s.status !== "DELIVERED").length}</h3></div></div>
      </div>

      <div className="row">

        {/* ✏️ UPDATE PANEL */}
        <div className="col-md-4">
          <div className="card p-4 shadow">
            <h4>Update Shipment</h4>

            <input
              className="form-control mb-2"
              value={trackingId}
              onChange={(e) => setTrackingId(e.target.value)}
              placeholder="Tracking ID"
            />

            <select
              className="form-control mb-2"
              value={status}
              onChange={(e) => setStatus(e.target.value)}
            >
              <option value="">Select Status</option>
              <option value="BOOKED">BOOKED</option>
              <option value="DISPATCHED">DISPATCHED</option>
              <option value="IN_TRANSIT">IN TRANSIT</option>
              <option value="OUT_FOR_DELIVERY">OUT FOR DELIVERY</option>
              <option value="DELIVERED">DELIVERED</option>
            </select>

            <input
              className="form-control mb-3"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="Location"
            />

            <button className="btn btn-success w-100 mb-2" onClick={updateShipment}>
              Update Shipment
            </button>

            <button className="btn btn-outline-primary w-100"
              onClick={() => navigate(`/track?id=${trackingId}`)}>
              View Shipment
            </button>

            <p className="text-center mt-2">{msg}</p>
          </div>
        </div>

        {/* 📦 TABLE */}
        <div className="col-md-8">
          <div className="card p-3 shadow">
            <h4>All Shipments</h4>

            <table className="table table-hover">
              <thead className="table-dark">
                <tr>
                  <th>ID</th>
                  <th>Status</th>
                  <th>Route</th>
                  <th>User</th>
                  <th>Type</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {shipments.map((s, i) => (
                  <tr
                    key={i}
                    onClick={() => {
                      setTrackingId(s.trackingId);
                      setSelectedId(s.trackingId);
                      setStatus(s.status);     // ✅ auto fill
                      setLocation(s.source);   // ✅ auto fill
                    }}
                    style={{
                      cursor: "pointer",
                      backgroundColor:
                        selectedId === s.trackingId ? "#e9f7ef" : "white",
                    }}
                  >
                    <td>{s.trackingId}</td>
                    <td><span className="badge bg-info">{s.status.replaceAll("_", " ")}</span></td>
                    <td>{s.source} → {s.destination}</td>
                    <td>{s.userEmail}</td>

<td style={{ fontWeight: "600" }}>
  {s.shippingType === "EXPRESS"
    ? "⚡ EXPRESS"
    : "📦 STANDARD"}
</td>

                    <td>
                      <button
                        className="btn btn-danger btn-sm"
                        onClick={(e) => {
                          e.stopPropagation();
                          deleteShipment(s.trackingId);
                        }}
                      >
                        Delete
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
  );
}

export default Admin;