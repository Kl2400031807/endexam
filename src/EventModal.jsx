function EventModal({ event, onClose }) {
  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        background: "rgba(0,0,0,0.5)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center"
      }}
    >
      <div
        style={{
          width: "350px",
          background: "white",
          padding: "20px",
          borderRadius: "10px",
          textAlign: "center"
        }}
      >
        <h2>{event.title}</h2>
        <p>{event.description}</p>

        <button
          onClick={onClose}
          style={{
            padding: "10px 15px",
            background: "#007bff",
            color: "white",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
            marginTop: "12px"
          }}
        >
          Close
        </button>
      </div>
    </div>
  );
}

export default EventModal;