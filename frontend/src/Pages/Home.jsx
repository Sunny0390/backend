import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();

  useEffect(() => {
    // Check if user is logged in
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/login");
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  const user = JSON.parse(localStorage.getItem("user") || "{}");

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        background: "linear-gradient(135deg, #6c63ff, #ff6584)",
        color: "#fff",
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
        textAlign: "center",
        padding: "20px",
      }}
    >
      <h1 style={{ fontSize: "2.5rem", marginBottom: "20px" }}>
        Welcome, {user.username || "User"}!
      </h1>
      <p style={{ fontSize: "1.2rem", marginBottom: "40px" }}>
        You are now logged in.
      </p>

      <button
        onClick={handleLogout}
        style={{
          padding: "12px 25px",
          borderRadius: "8px",
          border: "none",
          backgroundColor: "#fff",
          color: "#6c63ff",
          fontWeight: "bold",
          cursor: "pointer",
          transition: "all 0.3s",
        }}
        onMouseOver={(e) => {
          e.currentTarget.style.backgroundColor = "#eee";
        }}
        onMouseOut={(e) => {
          e.currentTarget.style.backgroundColor = "#fff";
        }}
      >
        Logout
      </button>
    </div>
  );
};

export default Home;
