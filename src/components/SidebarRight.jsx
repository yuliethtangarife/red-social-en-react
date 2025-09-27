function SidebarRight() {
  return (
    <div>
      <div style={{ background: "white", padding: "15px", borderRadius: "8px", marginBottom: "20px" }}>
        <h4>Upcoming Event</h4>
        <img src="https://www.w3schools.com/w3images/forest.jpg" alt="event" width="100%" />
        <p>Holiday - Friday 15:00</p>
      </div>

      <div style={{ background: "white", padding: "15px", borderRadius: "8px", marginBottom: "20px" }}>
        <h4>Friend Request</h4>
        <p>Jane Doe</p>
        <button>✅ Accept</button> <button>❌ Decline</button>
      </div>
    </div>
  );
}

export default SidebarRight;
