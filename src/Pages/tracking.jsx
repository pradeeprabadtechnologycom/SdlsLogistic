import React, { useState, useEffect } from "react";
import "../css/tracking.css";
import { useLocation } from "react-router-dom";
import axios from "axios";

import trackingImg from "../assets/Image/order-placed-tracking.svg";
import transitImg from "../assets/Image/in-transit-tracking.svg";
import deliveryImg from "../assets/Image/out-for-delivery-tracking.svg";
import deliveredImg from "../assets/Image/delivered-img-tracking.svg";

/* -------------------- BOTTOM ICONS -------------------- */
const steps = [
  { img: deliveredImg, title: "Delivered" },
  { img: deliveryImg, title: "Dispatched" },
  { img: transitImg, title: "In Transit" },
  { img: trackingImg, title: "Manifested" },
];

/* -------------------- FIXED STATUS ORDER -------------------- */
const STATUS_ORDER = [
  "Delivered",
  "Dispatched",
  "Pending",
  "In Transit",
  "Manifested",
];

/* -------------------- SAFE DATE PARSER -------------------- */
const safeTime = (v) => {
  const t = new Date(v).getTime();
  return isNaN(t) ? 0 : t;
};

/* -------------------- GET LATEST EVENT -------------------- */
const getLatestByDate = (rows = []) => {
  if (!Array.isArray(rows) || rows.length === 0) return null;

  return rows.reduce((latest, cur) => {
    return safeTime(cur.date_time || cur.updatedAt) >
      safeTime(latest?.date_time || latest?.updatedAt)
      ? cur
      : latest;
  }, rows[0]);
};

const TrackingPage = () => {
  const [inputValue, setInputValue] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const location = useLocation();

  /* -------------------- TRACK FUNCTION -------------------- */
  const handleTrack = async (value = inputValue) => {
    if (!value.trim()) {
      setResult({
        error: true,
        message: "Please enter a valid LR number!",
        timeline: [],
      });
      return;
    }

    setLoading(true);
    setResult(null);

   try {
      const response = await axios.post(
        "https://sdl.sdlscargo.com/lrtrack.php",
        { lr: value }
      );

      const api = response.data;

      if (api.success && Array.isArray(api.data) && api.data.length > 0) {
        /* 🔹 latest status */
        const latest = getLatestByDate(api.data);

        /* 🔹 unique 5-step timeline */
        const statusMap = new Map();

        [...api.data].reverse().forEach((item) => {
          if (!STATUS_ORDER.includes(item.status)) return;

          if (!statusMap.has(item.status)) {
            statusMap.set(item.status, {
              label: item.status,
              location: item.location || item.address || "-",
              date: item.date_time || item.updatedAt || "-",
            });
          }
        });

        const timeline = STATUS_ORDER
          .filter((s) => statusMap.has(s))
          .map((s) => statusMap.get(s));

        setResult({
          status: latest?.status || "-",
          location: latest?.location || latest?.address || "-",
          expectedDate: api.data[0]?.estimated_date || "-",
          lastUpdate: latest?.date_time || latest?.updatedAt || "-",
          timeline,
        });
      } else {
        setResult({
          error: true,
          message: "No tracking data found!",
          timeline: [],
        });
      }
    } catch (err) {
      setResult({
        error: true,
        message: "Tracking failed!",
        timeline: [],
      });
    }

    setLoading(false);
  };

  /* -------------------- AUTO SEARCH FROM BANNER -------------------- */
  useEffect(() => {
    if (location.state?.trackingNo) {
      setInputValue(location.state.trackingNo);
      handleTrack(location.state.trackingNo);
    }
  }, [location.state]);

  return (
    <>
      <section className="track-wrapper">
        <div className="container">
          <div className="row align-items-center">

            {/* LEFT */}
            <div className="col-lg-6 left-box">
              <h1 className="track-title fw-bold">
                Track <span>Orders & Shipment</span>
              </h1>
              <p className="track-desc">
                Enter LR number to track shipment status.
              </p>
            </div>

            {/* RIGHT */}
            <div className="col-lg-6">
              <div className="track-card shadow-lg">
                <h3 className="card-heading">Track Your Shipment</h3>

                <input
                  type="text"
                  className="track-input"
                  placeholder="Search By LR No"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleTrack()}
                />

                <div style={{ display: "flex", gap: 10 }}>
                  <button
                    className="track-btn"
                    onClick={() => handleTrack()}
                    disabled={loading}
                  >
                    {loading ? "Tracking..." : "Track Now"}
                  </button>

                  <button
                    className="track-btn"
                    style={{ background: "#777" }}
                    onClick={() => {
                      setInputValue("");
                      setResult(null);
                    }}
                  >
                    Clear
                  </button>
                </div>

                {loading && (
                  <div style={{ marginTop: 15, textAlign: "center" }}>
                    <div className="spinner-border text-warning" />
                  </div>
                )}
              </div>
            </div>

            {/* RESULT */}
            {result && !result.error && (
              <div className="lr-wrapper">
                <style>{`
                      .lr-wrapper {
                        background: #e9f6df;
                        border-radius: 12px;
                        padding: 20px;
                        margin-top: 20px;
                      }
                      .lr-header {
                        display: flex;
                        justify-content: space-between;
                        margin-bottom: 15px;
                        font-size: 14px;
                      }
                      .lr-header strong { color: #1e88e5; }
                      .lr-status { color: #2ecc71; font-weight: 600; }
                      .lr-timeline-item {
                        display: flex;
                        position: relative;
                        margin-bottom: 15px;
                      }
                      .lr-left {
                        width: 30px;
                        display: flex;
                        flex-direction: column;
                        align-items: center;
                      }
                      .lr-dot {
                        width: 18px;
                        height: 18px;
                        border-radius: 50%;
                        background: #2ecc71;
                      }
                      .lr-line {
                        width: 4px;
                        flex: 1;
                        background: #2ecc71;
                        margin-top: 2px;
                      }
                      .lr-card {
                        background: #fff;
                        border-radius: 10px;
                        padding: 12px;
                        width: 100%;
                        box-shadow: 0 4px 10px rgba(0,0,0,0.08);
                      }
                      .lr-card-header {
                        font-size: 14px;
                        font-weight: 600;
                      }
                      .lr-location {
                        font-size: 13px;
                        color: #555;
                      }
                      .lr-date {
                        font-size: 12px;
                        color: #777;
                        margin-top: 4px;
                      }
                    `}</style>
                <div className="lr-header">
                  <div>
                    <strong>LRN:</strong> {inputValue}
                  </div>
                  <div className="lr-status">
                    Status: {result.status}
                  </div>
                </div>

                <p><strong>Current Location:</strong> {result.location}</p>
                <p><strong>Expected Delivery:</strong> {result.expectedDate}</p>
                <p><strong>Last Update:</strong> {result.lastUpdate}</p>

                <hr />

                {Array.isArray(result.timeline) &&
                  result.timeline.map((t, i) => (
                    <div className="lr-timeline-item" key={i}>
                      <div className="lr-left">
                        <div className="lr-dot"></div>
                        {i !== result.timeline.length - 1 && (
                          <div className="lr-line"></div>
                        )}
                      </div>

                      <div className="lr-card">
                        <div className="lr-card-header">{t.label}</div>
                        <div className="lr-location">
                          Location: {t.location}
                        </div>
                        <div className="lr-date">
                          Updated: {t.date}
                        </div>
                      </div>
                    </div>
                  ))}
              </div>
            )}

            {result?.error && (
              <p style={{ color: "", marginTop: 27, textAlign: "center" }}>
                {result.message}
              </p>
            )}

          </div>
        </div>
      </section>

      {/* BOTTOM ICONS */}
      <section className="delivery-wrapper">
        <div className="container text-center">
          <div className="row mt-4">
            {steps.map((s, i) => (
              <div className="col-lg-3 col-md-6 status-box" key={i}>
                <img src={s.img} className="status-img" alt={s.title} />
                <h4 className="status-title">{s.title}</h4>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default TrackingPage;
