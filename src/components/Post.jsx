function Post({ name, time, text, image }) {
  return (
    <div style={{ background: "white", padding: "15px", marginBottom: "20px", borderRadius: "8px" }}>
      <strong>{name}</strong> • <small>{time}</small>
      <p>{text}</p>
      {image && <img src={image} alt="post" width="100%" style={{ borderRadius: "8px" }} />}
      <div style={{ marginTop: "10px" }}>
        <button>👍 Like</button> <button>💬 Comment</button>
      </div>
    </div>
  );
}

export default Post;
