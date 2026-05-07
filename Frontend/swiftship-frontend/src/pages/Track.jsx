import { useState, useEffect, useMemo } from "react";
import axios from "axios";
import { useSearchParams } from "react-router-dom";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  Polyline,
  useMap,
} from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

// 🔧 Fix Leaflet icon issue
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon-2x.png",
  iconUrl:
    "https://cdn-icons-png.flaticon.com/512/743/743922.png",
  shadowUrl:
    "https://unpkg.com/leaflet@1.7.1/dist/images/marker-shadow.png",
});

// 🇮🇳 INDIA BOUNDS
const indiaBounds = [
  [6.5, 68.0],
  [37.5, 97.5],
];

// 🚚 Truck Icon
const truckIcon = (angle) =>
  new L.DivIcon({
    html: `<div style="
      font-size:28px;
      transform: rotate(${angle}deg);
      transition: transform 0.2s linear;
    ">🚚</div>`,
    className: "",
    iconSize: [30, 30],
    iconAnchor: [15, 15],
  });

// 🔵 Source & 🟢 Destination
const sourceIcon = new L.Icon({
  iconUrl: "https://maps.google.com/mapfiles/ms/icons/blue-dot.png",
  iconSize: [30, 30],
});

const destinationIcon = new L.Icon({
  iconUrl: "https://maps.google.com/mapfiles/ms/icons/green-dot.png",
  iconSize: [30, 30],
});

// ✨ Mid points
const animePointIcon = new L.DivIcon({
  html: `<div style="
    width:10px;height:10px;background:#999;
    border-radius:50%;"></div>`,
});

function Track() {
  const [trackingId, setTrackingId] = useState("");
  const [data, setData] = useState([]);

  const [pathCoordinates, setPathCoordinates] = useState([]);
  const [roadRoute, setRoadRoute] = useState([]);

  const [animatedPosition, setAnimatedPosition] = useState(null);
  const [prevPosition, setPrevPosition] = useState(null);
  const [truckAngle, setTruckAngle] = useState(0);

  const [etaDate, setEtaDate] = useState(null);
  const [timeLeft, setTimeLeft] = useState("");

  const [shipment, setShipment] = useState(null);

 

  const [searchParams] = useSearchParams();

  // 📦 STATUS FLOW
  const steps = [
    "BOOKED",
    "DISPATCHED",
    "IN_TRANSIT",
    "OUT_FOR_DELIVERY",
    "DELIVERED",
  ];

  // 🔹 FETCH DATA
  const fetchTracking = async (id) => {
    try {
      const token = localStorage.getItem("token");

      const res = await axios.get(
        `http://localhost:8989/tracking/${id}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setData(res.data);

       const shipmentRes = await axios.get(
      `http://localhost:8989/shipment/${id}`,
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );

    setShipment(shipmentRes.data);
    } catch (err) {
      console.error(err);
    }
  };

  // 🔹 LOAD FROM URL
  useEffect(() => {
    const id = searchParams.get("id");
    if (id) {
      setTrackingId(id);
      fetchTracking(id);
    }
  }, []);

  // 🔁 AUTO REFRESH
  useEffect(() => {
    if (!trackingId) return;

    const interval = setInterval(() => {
      fetchTracking(trackingId);
    }, 5000);

    return () => clearInterval(interval);
  }, [trackingId]);

  // 🔹 SORT DATA
  const sortedData = useMemo(() => {
    return [...data].sort(
      (a, b) => new Date(b.timestamp) - new Date(a.timestamp)
    );
  }, [data]);

  const latest = sortedData[0];

  // 📦 STATUS


  const currentStatus = latest?.status || "BOOKED";

const shippingType  =
  shipment?.shippingType || "STANDARD";
  const currentStepIndex = steps.indexOf(currentStatus);

  // 🔹 RAW PATH
 const rawPath = useMemo(() => {
  // Filter out invalid coords first, then sort ascending (oldest to newest)
  return data
    .filter((i) => i.latitude && i.longitude)
    .sort((a, b) => new Date(a.timestamp) - new Date(b.timestamp))
    .map((i) => [Number(i.latitude), Number(i.longitude)]);
}, [data]);

// 📍 SOURCE & DESTINATION
const source = rawPath.length > 0 ? rawPath[0] : null;

const destination =
  rawPath.length > 0 ? rawPath[rawPath.length - 1] : null;

  // 📍 AUTO TRANSIT POINT
// 📍 TRANSIT POINT FROM ACTUAL ROAD


  // 🚚 SMOOTH TRUCK ANIMATION
  useEffect(() => {
  if (!latest?.latitude) return;

  const newPos = [Number(latest.latitude), Number(latest.longitude)];

  if (!prevPosition) {
    setAnimatedPosition(newPos);
    setPrevPosition(newPos);
    return;
  }


  // 🧭 CALCULATE DIRECTION ANGLE
  const latDiff = newPos[0] - prevPosition[0];
  const lngDiff = newPos[1] - prevPosition[1];

  const angle = Math.atan2(latDiff, lngDiff) * (180 / Math.PI);
  setTruckAngle(angle + 90);

  let step = 0;
  const steps = 30;

  const latStep = latDiff / steps;
  const lngStep = lngDiff / steps;

  const interval = setInterval(() => {
    step++;
    setAnimatedPosition([
      prevPosition[0] + latStep * step,
      prevPosition[1] + lngStep * step,
    ]);

    if (step >= steps) clearInterval(interval);
  }, 60);

  setPrevPosition(newPos);

  return () => clearInterval(interval);
}, [latest?.latitude, latest?.longitude]);

  // 🛣 REAL ROAD ROUTE (OSRM)
  const fetchRoute = async (start, end) => {
    try {
      const res = await fetch(
        `https://router.project-osrm.org/route/v1/driving/${start[1]},${start[0]};${end[1]},${end[0]}?overview=full&geometries=geojson`
      );

      const data = await res.json();

      return data.routes[0].geometry.coordinates.map(([lng, lat]) => [
        lat,
        lng,
      ]);
    } catch {
      return [];
    }
  };

// 🔹 BUILD ROUTE
// 🔹 BUILD ROUTE
// 🔹 BUILD ROUTE
// 🛣 BUILD ROUTE THROUGH ALL LOCATIONS
useEffect(() => {

  const buildRoute = async () => {

    if (rawPath.length < 2) return;

    let fullRoute = [];

    // 🔹 Build road between every checkpoint
    for (let i = 0; i < rawPath.length - 1; i++) {

      const start = rawPath[i];
      const end = rawPath[i + 1];

      const segment = await fetchRoute(
        start,
        end
      );

      fullRoute = [
        ...fullRoute,
        ...segment,
      ];
    }

    setRoadRoute(fullRoute);
  };

  buildRoute();

}, [rawPath]);

    // 🔹 Merge clean route


// Add rawPath to dependencies to ensure they stay in sync
 // 🔥 important change
  // 🎯 AUTO FOLLOW
  const AutoFollow = ({ position }) => {
    const map = useMap();

    useEffect(() => {
      if (position) {
        map.setView(position, map.getZoom(), {
        animate: true,
       duration: 0.5,
});
      }
    }, [position]);

    return null;
  };

  // 🚚 ESTIMATED DELIVERY LOGIC
useEffect(() => {
  if (!latest) return;

  // ✅ Example:
  // EXPRESS = 3 Days
  // STANDARD = 6 Days

  let daysToAdd = shippingType === "EXPRESS" ? 3 : 6;

  // Reduce ETA based on shipment progress
  switch (currentStatus) {
    case "BOOKED":
      break;

    case "DISPATCHED":
      daysToAdd -= 1;
      break;

    case "IN_TRANSIT":
      daysToAdd -= 2;
      break;

    case "OUT_FOR_DELIVERY":
      daysToAdd = 0;
      break;

    case "DELIVERED":
      daysToAdd = 0;
      break;

    default:
      break;
  }

  const baseTime = new Date(latest.timestamp);

  const estimated = new Date(baseTime);
  estimated.setDate(estimated.getDate() + daysToAdd);

  setEtaDate(estimated);
}, [latest, currentStatus, shippingType]);
// ⏳ LIVE COUNTDOWN

// ⏳ LIVE COUNTDOWN
useEffect(() => {
  if (!etaDate || !latest) return;

  if (currentStatus === "DELIVERED") {
    setTimeLeft("✅ Delivered Successfully");
    return;
  }

  const interval = setInterval(() => {
    const now = new Date();
    const diff = etaDate - now;

    if (diff <= 0) {
      setTimeLeft("🚚 Arriving Soon");
      return;
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));

    const hours = Math.floor(
      (diff % (1000 * 60 * 60 * 24)) /
      (1000 * 60 * 60)
    );

    setTimeLeft(`${days}d ${hours}h remaining`);

  }, 1000);

  return () => clearInterval(interval);

}, [etaDate, currentStatus, latest]);

  // 📅 CHECK IF DELIVERY IS TODAY
const isToday =
  etaDate &&
  new Date().toDateString() ===
    etaDate.toDateString();

  return (
    <div className="container mt-4" style={{ maxWidth: "700px" }}>
      <h2 className="text-center mb-4">📦 Track Shipment</h2>

      {/* INPUT */}
      <div className="d-flex mb-3">
        <input
          className="form-control me-2"
          value={trackingId}
          onChange={(e) => setTrackingId(e.target.value)}
          placeholder="Enter Tracking ID"
        />
        <button
          className="btn btn-primary"
          onClick={() => fetchTracking(trackingId)}
        >
          Track
        </button>

        
      </div>


   
      

      

      {/* MAP */}
      {rawPath.length > 0 && (
        <MapContainer
          center={animatedPosition || source || [22.9734, 78.6569]}
          zoom={6}
          minZoom={5}
          maxBounds={indiaBounds}
          maxBoundsViscosity={1.0}
          style={{ height: "400px", borderRadius: "12px" }}
        >
          <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

          <AutoFollow position={animatedPosition} />

          <Polyline positions={roadRoute} color="blue" weight={5} />

          

          {source && <Marker position={source} icon={sourceIcon} />}
          
          {destination && (
            <Marker position={destination} icon={destinationIcon} />
          )}

         {animatedPosition && (
  <Marker position={animatedPosition} icon={truckIcon(truckAngle)}>
    <Popup>🚚 Live Location</Popup>
  </Marker>
)}
        </MapContainer>
      )}

      

      {/* STATUS */}
    <div className="card p-3 mt-3">
  <h5>Shipment Status</h5>

  <div style={{ position: "relative", marginTop: "20px" }}>
    
    {/* 🔵 BACKGROUND LINE (The gray track) */}
    <div
      style={{
        position: "absolute",
        top: "15px",
        // The line starts at the center of the first segment
        left: `${100 / (steps.length * 2)}%`, 
        // The line ends at the center of the last segment
        right: `${100 / (steps.length * 2)}%`,
        height: "4px",
        background: "#ddd",
        zIndex: 0,
      }}
    />

    {/* 🟢 PROGRESS LINE (The green fill) */}
    <div
      style={{
        position: "absolute",
        top: "15px",
        left: `${100 / (steps.length * 2)}%`,
        /* 
           The width is the percentage of the background line covered.
           Calculation: (currentStepIndex / (totalSteps - 1)) * 100% of the background line's width
        */
        width: `calc(${ (currentStepIndex / (steps.length - 1)) * 100}% - ${ (currentStepIndex / (steps.length - 1)) * (100 / steps.length) }%)`,
        height: "4px",
        background: "#28a745",
        zIndex: 1,
        borderRadius: "2px",
        transition: "width 0.3s ease",
      }}
    />
{/* 🚚 DELIVERY TYPE */}


    

    {/* 🔘 STEPS */}
    <div className="d-flex justify-content-between position-relative">
      {steps.map((step, index) => {
        const isCompleted = index < currentStepIndex;
        const isActive = index === currentStepIndex;

        return (
          <div key={step} style={{ textAlign: "center", flex: 1 }}>
            <div
              style={{
                width: 30,
                height: 30,
                margin: "0 auto",
                borderRadius: "50%",
                background: isCompleted ? "#28a745" : isActive ? "#007bff" : "#ccc",
                color: "white",
                lineHeight: "30px",
                zIndex: 2,
                position: "relative",
              }}
            >
              {index + 1}
            </div>

            <small style={{ marginTop: "5px", display: "block" }}>
              {step.replaceAll("_", " ")}
            </small>
          </div>
        );
      })}
    </div>
  </div>
</div>

{/* 🚚 ESTIMATED DELIVERY */}
{/* 🚚 ESTIMATED DELIVERY */}
{etaDate && (
  <div
    className="card mt-4 border-0 shadow-lg"
    style={{
      borderRadius: "20px",
      overflow: "hidden",
      background:
        "linear-gradient(135deg, #f8fff8, #eef7ff)",
    }}
  >
    <div className="p-4">

      <div className="d-flex justify-content-between align-items-center">

        <div>
          <h3 className="fw-bold mb-2">
            🚚 Estimated Delivery
          </h3>

          <h2 className="text-success fw-bold">
            {etaDate.toLocaleDateString()}
          </h2>

       {currentStatus === "DELIVERED" ? (

  <h5 className="text-primary fw-bold">
    ✅ Delivered Successfully
  </h5>

) : isToday ? (

  <h5 className="text-success fw-bold">
    Order will be delivered before 11 PM
  </h5>

) : null}
        </div>

        <div
          style={{
            fontSize: "60px",
          }}
        >
          {shippingType === "EXPRESS"
            ? "⚡"
            : "📦"}
        </div>
      </div>

      <hr />

      <div className="d-flex justify-content-between align-items-center">

        <div>
          <h6 className="text-muted mb-1">
            Delivery Type
          </h6>

          <h5 className="fw-bold">
            {shippingType}
          </h5>
        </div>

        <div className="text-end">
          <h6 className="text-muted mb-1">
            Remaining Time
          </h6>

          <h5 className="fw-bold text-primary">
            {timeLeft}
          </h5>
        </div>
      </div>
    </div>
  </div>
)}


    </div>
  );
  
}


export default Track;