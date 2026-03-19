import React, { useState, useEffect } from "react";
import { Container, Table } from "react-bootstrap";
import "../css/PincodeService.css";
import { FaSearch } from "react-icons/fa";
import { useLocation } from "react-router-dom";
import axios from "axios";

const PincodeService = () => {
  const [pincode, setPincode] = useState("");
  const [serviceData, setServiceData] = useState({});
  const [loading, setLoading] = useState(false);
  const [hasSearch, setHasSearch] = useState(false);

  const location = useLocation();

  // 🔹 PINCODE API
  const fetchPincode = async (pin) => {
    if (!/^\d{6}$/.test(pin)) return;

    setLoading(true);
    setHasSearch(true);
    setServiceData({});

    try {
      const response = await axios.post(
        "https://sdl.sdlscargo.com/pinservice.php",
        { pin }
      );

      const result = response.data;

      if (result.success) {
        setServiceData(result.data);
      } else {
        setServiceData({});
      }
    } catch (error) {
      console.log("API Error:", error);
      setServiceData({});
    }

    setLoading(false);
  };

  // 🔹 Banner se auto search
  useEffect(() => {
    if (location.state?.pincode) {
      setPincode(location.state.pincode);
      fetchPincode(location.state.pincode);
    }
  }, [location.state]);

  return (
    <div className="pincode-wrapper">
      <Container>
        <h1 className="main-title fw-bold">PIN Code Serviceability</h1>

        {/* Search Box */}
        <div className="search-box">
          <input
            type="text"
            className="search-input"
            placeholder="Enter PIN Code"
            value={pincode}
            maxLength={6}
            onChange={(e) => setPincode(e.target.value.replace(/\D/g, ""))}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                fetchPincode(pincode);
              }
            }}
          />

          <button
            className="search-btn"
            onClick={() => fetchPincode(pincode)}
            disabled={loading}
          >
            <FaSearch />
          </button>
        </div>

        {/* Loading */}
        {loading && <p className="mt-2">Loading...</p>}

        {/* Result Message */}
        {hasSearch && serviceData?.pincode && (
          <h4 className="valid-msg">
            {serviceData.pincode} is a valid pincode, serviceability listed below
          </h4>
        )}

        {/* TABLE */}
        {/* {hasSearch && !loading && serviceData?.pincode && (
          <div className="mt-2">
            <div className="table-responsive ">
              <table className="table table-hover table-striped table-bordered shadow rounded">
                <thead className="table- text-center">
                  <tr>
                    <th>PINCODE</th>
                    <th>STATE</th>
                    <th>CITY</th>
                    <th>DISPATCH CENTER</th>
                    <th>ODA</th>
                  </tr>
                </thead>
                <tbody className="text-center">
                  <tr>
                    <td>{serviceData.pincode}</td>
                    <td>{serviceData.state}</td>
                    <td>{serviceData.city}</td>
                    <td>{serviceData.center}</td>
                    <td
                      className={serviceData.oda ? "text-success" : "text-danger"}
                    >
                      {serviceData.oda ? "Yes" : "No"}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Not Available */}
        {/* {hasSearch && !loading && !serviceData?.pincode && (
          <p className="text-danger mt-3">Service not available</p>
        )} */} 

             {hasSearch && serviceData?.pincode && (
          <Table bordered hover responsive className="service-table mt-3">
            <thead className="table- text-center">
                  <tr>
                    <th>PINCODE</th>
                    <th>STATE</th>
                    <th>CITY</th>
                    <th>DISPATCH CENTER</th>
                    <th>ODA</th>
                  </tr>
                </thead>
                <tbody className="text-center ">
                  <tr>
                    <td className="text-dark">{serviceData.pincode}</td>
                    <td className="text-dark">{serviceData.state}</td>
                    <td className="text-dark">{serviceData.city}</td>
                    <td className="text-dark">{serviceData.center}</td>
                    <td
                      className={serviceData.oda ? "text-success" : "text-danger"}
                    >
                      {serviceData.oda ? "Yes" : "No"}
                    </td>
                  </tr>
                </tbody>
          </Table>
        )}

        {hasSearch && !loading && !serviceData?.pincode && (
          <p className="text-white mt-3">Service not available</p>
        )}
      </Container>
    </div>
  );
};

export default PincodeService;
