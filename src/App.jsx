import { useState } from "react";
import Navbar from "./components/Navbar";
import ProfileCard from "./components/ProfileCard";
import PostList from "./components/PostList";
import SidebarRight from "./components/SidebarRight";
import Login from "./components/login";

function App() {
  const [user, setUser] = useState(null);

  return user ? (
    <div className="app">
      <Navbar onLogout={() => setUser(null)} />
      <div style={{ display: "flex", marginTop: "20px" }}>
        {/* Columna izquierda */}
        <div style={{ flex: "1", marginLeft: "20px" }}>
          <ProfileCard />
        </div>

        {/* Centro */}
        <div style={{ flex: "2", margin: "0 20px" }}>
          <PostList />
        </div>

        {/* Derecha */}
        <div style={{ flex: "1", marginRight: "20px" }}>
          <SidebarRight />
        </div>
      </div>
    </div>
  ) : (
    <Login onLogin={setUser} />
  );
}

export default App;
