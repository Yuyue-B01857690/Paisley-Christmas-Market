
import { useEffect, useState } from "react";
import { apiRequest } from "./api";

function Stalls() {
  const [stalls, setStalls] = useState([]);
  const [error, setError] = useState("");

  const loadStalls = async () => {
    try {
      const data = await apiRequest("/stalls");
      setStalls(Array.isArray(data) ? data : data.stalls || []);
    } catch (err) {
      setError(err.message);
    }
  };

  useEffect(() => {
    loadStalls();
  }, []);

  return (
    <div>
      <h2>Market Stalls</h2>

      {error && <p>{error}</p>}

      {stalls.map((stall) => (
        <div key={stall.stall_id}>
          <h3>{stall.stall_name}</h3>
          <p>{stall.category}</p>
          <p>{stall.description}</p>
        </div>
      ))}
    </div>
  );
}

export default Stalls;
