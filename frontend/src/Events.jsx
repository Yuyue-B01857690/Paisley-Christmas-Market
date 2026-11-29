
import { useEffect, useState } from "react";
import { apiRequest } from "./api";

function Events() {
  const [events, setEvents] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    apiRequest("/events")
      .then((data) => {
        setEvents(Array.isArray(data) ? data : data.events || []);
      })
      .catch((err) => setError(err.message));
  }, []);

  return (
    <div>
      <h2>Christmas Market Events</h2>

      {error && <p>{error}</p>}

      {events.map((event) => (
        <div key={event.event_id}>
          <h3>{event.event_name}</h3>
          <p>{event.description}</p>
          <p>{event.event_date}</p>
        </div>
      ))}
    </div>
  );
}
export default Events;
