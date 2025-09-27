import { useState } from "react";

function Login({ onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulación de login (usuario: admin / pass: 1234)
    if (username === "admin" && password === "1234") {
      onLogin(username);
    } else {
      alert("Usuario o contraseña incorrectos");
    }
  };

  return (
    <div style={{ 
      display: "flex", justifyContent: "center", alignItems: "center", 
      height: "100vh", background: "#f0f2f5" 
    }}>
      <form 
        onSubmit={handleSubmit} 
        style={{ 
          background: "white", padding: "30px", borderRadius: "10px", 
          boxShadow: "0px 2px 6px rgba(0,0,0,0.2)", width: "300px" 
        }}
      >
        <h2 style={{ textAlign: "center", marginBottom: "20px" }}>Login</h2>
        
        <input
          type="text"
          placeholder="Usuario"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          style={{ width: "100%", padding: "10px", marginBottom: "15px", borderRadius: "5px", border: "1px solid #ccc" }}
        />

        <input
          type="password"
          placeholder="Contraseña"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={{ width: "100%", padding: "10px", marginBottom: "15px", borderRadius: "5px", border: "1px solid #ccc" }}
        />

        <button type="submit" style={{ width: "100%" }}>
          Iniciar sesión
        </button>
      </form>
    </div>
  );
}

export default Login;
