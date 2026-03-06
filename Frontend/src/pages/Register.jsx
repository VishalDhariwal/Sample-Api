import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/api";

function Register() {

  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const register = async () => {
    try {

      await API.post("/auth/register", {
        email,
        password,
        role: "user"
      });

      alert("User registered");

      navigate("/");

    } catch (err) {

      alert("Registration failed");

    }
  };

  return (
    <div>

      <h2>Register</h2>

      <input
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <br /><br />

      <input
        placeholder="Password"
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <br /><br />

      <button onClick={register}>Register</button>

    </div>
  );
}

export default Register;