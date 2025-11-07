import React, { useState } from "react";
import useUserStore from "./store/useUserStore";
import "./App.css";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const { username, setUsername } = useUserStore();
  const [input, setInput] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    if (input.trim()) {
      setUsername(input);
      setIsLoggedIn(true);
    }
  };

  return (
    <div className="app-container">
      {!isLoggedIn ? (
        <div className="login-container">
          <h2>Login</h2>
          <form onSubmit={handleLogin} className="login-form">
            <input
              type="text"
              placeholder="Enter your username"
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
            <button type="submit">Login</button>
          </form>
        </div>
      ) : (
        <div className="dashboard-container">
          <h2>Welcome, {username}!</h2>
          <p>You have successfully logged in 🎉</p>
        </div>
      )}
    </div>
  );
}

export default App;
