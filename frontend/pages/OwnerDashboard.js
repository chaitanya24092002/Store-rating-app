import { useEffect, useState } from "react";
import api from "../api";

export default function OwnerDashboard() {
  const [data, setData] = useState({ users: [], averageRating: 0 });

  useEffect(() => {
    api.get("/owner/dashboard").then(res => setData(res.data));
  }, []);

  return (
    <div>
      <h2>Store Owner</h2>
      <h3>Average Rating: {data.averageRating}</h3>

      {data.users.map((u, i) => (
        <p key={i}>{u.name} rated {u.rating}</p>
      ))}
    </div>
  );
}
