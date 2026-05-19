import axios from "axios";
import { useEffect, useState } from "react";

const Assignment2Page = () => {
  const [info, setInfo] = useState(null);

  useEffect(() => {
    axios.get("http://localhost:3001/assignment2").then((res) => setInfo(res.data));
  }, []);

  return (
    <div>
      <div className="page-header">
        <h1>Assignment 2</h1>
        <p>Served by a separate backend service running on port 3001</p>
      </div>

      {info ? (
        <div className="service-badge">
          <h3>{info.service}</h3>
          <div className="port-chip">Port {info.port}</div>
          <p>{info.message}</p>
        </div>
      ) : (
        <p style={{ color: "#64748b" }}>Loading from Backend Service Two...</p>
      )}
    </div>
  );
};

export default Assignment2Page;
