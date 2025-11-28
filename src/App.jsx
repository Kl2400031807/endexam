import { useState } from "react";

const events = [
  {
    id: 1,
    title: "Tech Fest",
    date: "12 Dec 2025",
    venue: "Main Auditorium",
    color: "#4f46e5",
    description: "A day full of coding, robotics, and tech competitions!"
  },
  {
    id: 2,
    title: "Cultural Day",
    date: "18 Dec 2025",
    venue: "Open Air Theatre",
    color: "#059669",
    description: "Music, dance, drama and cultural performances."
  },
  {
    id: 3,
    title: "Sports Meet",
    date: "22 Dec 2025",
    venue: "College Ground",
    color: "#dc2626",
    description: "Athletics, games, and inter-department competitions."
  }
];

function App() {
  const [selectedEvent, setSelectedEvent] = useState(null);

  return (
    <div className="page">
      <div className="content">
        <h1 className="heading">Upcoming Events</h1>
        <p className="sub">Click any event card to view details.</p>

        <div className="event-grid">
          {events.map((event) => (
            <div
              key={event.id}
              className="event-card"
              style={{ borderTop: `4px solid ${event.color}` }}
              onClick={() => setSelectedEvent(event)}
            >
              <h2>{event.title}</h2>
              <p className="event-info">
                {event.date} • {event.venue}
              </p>
            </div>
          ))}
        </div>
      </div>

      {selectedEvent && (
        <div className="modal-overlay" onClick={() => setSelectedEvent(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h2 className="modal-title">{selectedEvent.title}</h2>
            <p className="modal-sub">
              {selectedEvent.date} • {selectedEvent.venue}
            </p>
            <p className="modal-desc">{selectedEvent.description}</p>

            <button
              className="close-btn"
              onClick={() => setSelectedEvent(null)}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
