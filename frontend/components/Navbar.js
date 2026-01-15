export default function Navbar() {
  return (
    <div>
      <button onClick={() => { localStorage.clear(); window.location="/"; }}>
        Logout
      </button>
    </div>
  );
}
