
import { useEffect, useState } from "react";
import { apiRequest } from "./api";

function ApiTest() {
  const [result, setResult] = useState("Connecting...");
  const [error, setError] = useState("");

  useEffect(() => {
    apiRequest("/health")
      .then((data) => {
        setResult(data.message);
      })
      .catch((err) => {
        setError(err.message);
      });
  }, []);

  return (
    <div>
      <h2>Backend Connection Test</h2>

      {error ? (
        <p>Connection failed: {error}</p>
      ) : (
        <p>{result}</p>
      )}
    </div>
  );
}

export default ApiTest;
