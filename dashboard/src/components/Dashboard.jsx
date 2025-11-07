import React from "react";
import { useNavigate } from "react-router-dom";
import useUserStore from "../store/useUserStore";

function Dashboard() {
  const { username, theme, toggleTheme, logout } = useUserStore();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const cards = [
    { title: "Profile", text: "View and edit your personal details." },
    { title: "Settings", text: "Customize your preferences easily." },
    { title: "Analytics", text: "See how your data performs." },
  ];

  return (
    <div className={`dashboard-container ${theme}`}>
      <div className="dashboard-header">
        <h2>Welcome, {username}!</h2>
        <div className="dashboard-buttons">
          <button onClick={toggleTheme}>
            Switch to {theme === "light" ? "Dark" : "Light"} Mode
          </button>
          <button onClick={handleLogout}>Logout</button>
        </div>
      </div>

      <div className="cards-container">
        {cards.map((card, index) => (
          <div className="card" key={index}>
            <h3>{card.title}</h3>
            <p>{card.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Dashboard;
