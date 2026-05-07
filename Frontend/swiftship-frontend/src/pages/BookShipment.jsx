import { useState } from "react";
import axios from "axios";

function BookShipment() {

  const [sender, setSender] = useState("");
  const [receiver, setReceiver] = useState("");
  const [source, setSource] = useState("");
  const [destination, setDestination] = useState("");
  const [trackingId, setTrackingId] = useState("");

  const [weight, setWeight] = useState("");
  const [shippingType, setShippingType] =
    useState("STANDARD");

  const [loading, setLoading] = useState(false);

  // ✅ BOOK SHIPMENT
  const book = async () => {

    try {

      setLoading(true);

      const token =
        localStorage.getItem("token");

      const res = await axios.post(
        "http://localhost:8989/shipment/create",
        {
          senderName: sender,
          receiverName: receiver,
          source,
          destination,
          weight: parseFloat(weight),
          shippingType,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setTrackingId(res.data.trackingId);

    } catch (err) {

      console.error(err);

      alert("Booking Failed ❌");

    } finally {

      setLoading(false);
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(135deg, #eff6ff, #dbeafe)",
      }}
      className="py-5"
    >

      <div className="container">

        <div
          className="card border-0 shadow-lg overflow-hidden"
          style={{
            borderRadius: "25px",
          }}
        >

          <div className="row g-0">

            {/* LEFT SECTION */}
            <div
              className="col-lg-5 text-white p-5 d-flex flex-column justify-content-center"
              style={{
                background:
                  "linear-gradient(135deg, #0f172a, #1e40af)",
              }}
            >

              <h1
                className="fw-bold mb-4"
                style={{
                  fontSize: "55px",
                }}
              >
                📦 Book Shipment
              </h1>

              <p
                className="lead"
                style={{
                  color: "#dbeafe",
                }}
              >
                Fast, secure and real-time
                shipment booking platform.
              </p>

              <div className="mt-5">

                <div className="mb-4">

                  <h5 className="fw-bold">
                    ⚡ Express Delivery
                  </h5>

                  <p style={{ color: "#cbd5e1" }}>
                    Faster shipment delivery.
                  </p>
                </div>

                <div className="mb-4">

                  <h5 className="fw-bold">
                    📍 Live Tracking
                  </h5>

                  <p style={{ color: "#cbd5e1" }}>
                    Track shipments in real time.
                  </p>
                </div>

                <div>

                  <h5 className="fw-bold">
                    🔒 Secure Booking
                  </h5>

                  <p style={{ color: "#cbd5e1" }}>
                    Safe and reliable logistics.
                  </p>
                </div>
              </div>
            </div>

            {/* RIGHT SECTION */}
            <div className="col-lg-7 p-5">

              <h2 className="fw-bold mb-4">
                Shipment Details
              </h2>

              <div className="row">

                {/* SENDER */}
                <div className="col-md-6 mb-3">

                  <label className="form-label fw-semibold">
                    Sender Name
                  </label>

                  <input
                    className="form-control form-control-lg"
                    placeholder="Enter sender name"
                    onChange={(e) =>
                      setSender(e.target.value)
                    }
                  />
                </div>

                {/* RECEIVER */}
                <div className="col-md-6 mb-3">

                  <label className="form-label fw-semibold">
                    Receiver Name
                  </label>

                  <input
                    className="form-control form-control-lg"
                    placeholder="Enter receiver name"
                    onChange={(e) =>
                      setReceiver(e.target.value)
                    }
                  />
                </div>

                {/* SOURCE */}
                <div className="col-md-6 mb-3">

                  <label className="form-label fw-semibold">
                    Source
                  </label>

                  <input
                    className="form-control form-control-lg"
                    placeholder="Shipment source"
                    onChange={(e) =>
                      setSource(e.target.value)
                    }
                  />
                </div>

                {/* DESTINATION */}
                <div className="col-md-6 mb-3">

                  <label className="form-label fw-semibold">
                    Destination
                  </label>

                  <input
                    className="form-control form-control-lg"
                    placeholder="Shipment destination"
                    onChange={(e) =>
                      setDestination(e.target.value)
                    }
                  />
                </div>

                {/* WEIGHT */}
                <div className="col-md-6 mb-3">

                  <label className="form-label fw-semibold">
                    Weight (kg)
                  </label>

                  <input
                    type="number"
                    className="form-control form-control-lg"
                    placeholder="Enter weight"
                    onChange={(e) =>
                      setWeight(e.target.value)
                    }
                  />
                </div>

                {/* TYPE */}
                <div className="col-md-6 mb-4">

                  <label className="form-label fw-semibold">
                    Shipping Type
                  </label>

                  <select
                    className="form-control form-control-lg"
                    onChange={(e) =>
                      setShippingType(e.target.value)
                    }
                  >
                    <option value="STANDARD">
                      STANDARD
                    </option>

                    <option value="EXPRESS">
                      EXPRESS
                    </option>
                  </select>
                </div>
              </div>

              {/* BUTTON */}
              <button
                className="btn btn-primary btn-lg w-100 fw-bold py-3"
                onClick={book}
                disabled={loading}
              >
                {loading
                  ? "Booking..."
                  : "Book Shipment"}
              </button>

              {/* TRACKING ID */}
              {trackingId && (

                <div
                  className="alert alert-success mt-4 text-center"
                  style={{
                    borderRadius: "15px",
                  }}
                >

                  <h5 className="fw-bold">
                    ✅ Shipment Booked Successfully
                  </h5>

                  <p className="mb-1">
                    Tracking ID
                  </p>

                  <h4 className="fw-bold">
                    {trackingId}
                  </h4>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default BookShipment;