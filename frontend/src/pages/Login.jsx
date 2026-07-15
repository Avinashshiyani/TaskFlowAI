import axios from "axios";
import React, { useState } from "react";
import { useNavigate } from "react-router";

const Login = () => {
  // for navigation
  const navigate = useNavigate();

  // getting data from
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // handle submit
  const handleSubmit = async (e) => {
    try {
      e.preventDefault();
      if (email.length === 0 || password.length === 0) {
        return setError("Fields are missing");
      }
      const response = await axios.post(
        "https://taskflowai-58nf.onrender.com/api/auth/login",
        { email, password },
      );
      localStorage.setItem("token", response.data.token);
      setSuccess("Login successful");
      navigate("/dashboard");
    } catch (error) {
      setError(error.response?.data?.message);
    }
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button type="submit">Login</button>
      </form>
      {error && <p>{error}</p>}
      {success && <p>Login successfully</p>}
    </div>
  );
};

export default Login;
