import { useEffect, useState } from "react";
import api from "../api";

export default function UserDashboard() {
  const [stores, setStores] = useState([]);

  useEffect(() => {
    api.get("/user/stores").then(res => setStores(res.data));
  }, []);

  const rate = (store_id, rating) => {
    api.post("/user/rate", { store_id, rating });
    alert("Rating Submitted");
  };

  return (
    <div>
      <h2>Stores</h2>
      {stores.map(s => (
        <div key={s.id}>
          {s.name} - {s.address} ⭐ {s.rating}
          <select onChange={e => rate(s.id, e.target.value)}>
            <option>Rate</option>
            <option>1</option><option>2</option><option>3</option>
            <option>4</option><option>5</option>
          </select>
        </div>
      ))}
    </div>
  );
}
