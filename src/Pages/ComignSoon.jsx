import React from "react";
import { Link, useNavigate } from "react-router-dom";
import "../css/ComignSoon.css";

const ComingSoon = () => {
  const navigate = useNavigate();

  return (
    <div className="coming-wrapper">
      <div className="overlay"></div>

      <div className="content-box text-center">
        <h1 className="title">COMING SOON</h1>

        <button
          onClick={() => navigate("/")}
          className="notify-btn"
        >
          Go to Home
        </button>
      </div>
    </div>
  );
};

export default ComingSoon;
