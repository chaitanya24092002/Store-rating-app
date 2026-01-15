import { useEffect, useState } from "react";
import api from "../api";

export default function AdminDashboard() {
  const [stats, setStats] = useState({});
  const [users, setUsers] = useState([]);
  const [stores, setStores] = useState([]);

  useEffect(() => {
    api.get("/admin/dashboard").then(res => setStats(res.data));
    api.get("/admin/users").then(res => setUsers(res.data));
    api.get("/admin/stores").then(res => setStores(res.data));
  }, []);

  return (
    <div>
      <h2>Admin Dashboard</h2>
      <p>Users: {stats.totalUsers}</p>
      <p>Stores: {stats.totalStores}</p>
      <p>Ratings: {stats.totalRatings}</p>

      <h3>Users</h3>
      {users.map(u => <p key={u.id}>{u.name} - {u.role}</p>)}

      <h3>Stores</h3>
      {stores.map(s => <p key={s.id}>{s.name} ⭐ {s.rating}</p>)}
    </div>
  );
}
