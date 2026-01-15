export default function StoreCard({ store }) {
  return (
    <div>
      <h4>{store.name}</h4>
      <p>{store.address}</p>
      <p>⭐ {store.rating}</p>
    </div>
  );
}
