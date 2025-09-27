function ProfileCard() {
  return (
    <div style={{ background: "white", padding: "15px", borderRadius: "8px" }}>
      <h3>My Profile</h3>
      <img
        src="https://www.w3schools.com/w3images/avatar2.png"
        alt="profile"
        width="80"
        style={{ borderRadius: "50%" }}
      />
      <p>Designer, UI</p>
      <p>London, UK</p>
      <p>April 1, 1988</p>
    </div>
  );
}

export default ProfileCard;
