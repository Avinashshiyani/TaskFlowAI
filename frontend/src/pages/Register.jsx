import axios from "axios";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Register = () => {
  // user input data states
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState();
dddddd

  // navigation
  const navigate = useNavigate();

  // handle submit form data
  const handleSubmit = async (e) => {
    try {
      e.preventDefault();
      if (name.length === 0 || email.length === 0 || password.length === 0) {
        setError("Fields Are required");
      } else {
        const formData = await axios.post(
          "https://taskflowai-58nf.onrender.com/api/auth/register",
          { name, email, password },
        );
        navigate("/login");
      }
    } catch (error) {
      setError(error.response?.data?.message || "something Went wrong");
    }
  };

  return (
    <div>
      <div>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Enter Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <br />
          <br />
          <input
            type="text"
            placeholder="Enter Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <br />
          <br />
          <input
            type="password"
            placeholder="Enter password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <br />
          <br />
          <button>Submit</button>
        </form>
        {error && <p>{error}</p>}
        {success && <p>Registration successfully</p>}
      </div>
    </div>
  );
};

export default Register;
