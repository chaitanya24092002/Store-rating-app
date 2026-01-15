import { useState } from "react";
import api from "../api";

export default function Register() {
  const [data, setData] = useState({});

  const register = async () => {
    await api.post("/auth/register", data);
    alert("Registered");
    window.location = "/";
  };

  return (
    <div>
      <h2>Register</h2>
      <input placeholder="Name" onChange={e => setData({ ...data, name: e.target.value })} />
      <input placeholder="Email" onChange={e => setData({ ...data, email: e.target.value })} />
      <input placeholder="Address" onChange={e => setData({ ...data, address: e.target.value })} />
      <input type="password" placeholder="Password" onChange={e => setData({ ...data, password: e.target.value })} />
      <button onClick={register}>Register</button>
    </div>
  );
}
