import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import useUserStore from "../store/useUserStore";

function Login() {
  const [input, setInput] = useState("");
  const navigate = useNavigate();
  const { setUsername } = useUserStore();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (input.trim() === "") return alert("Please enter a username!");
    setUsername(input.trim());
    navigate("/dashboard");
  };

  return (
    <div className="login-container">
      <h2>Login</h2>
      <form onSubmit={handleSubmit} className="login-form">
        <input
          type="text"
          placeholder="Enter your username"
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button type="submit">Login</button>
      </form>
    </div>
  );
}

export default Login;
