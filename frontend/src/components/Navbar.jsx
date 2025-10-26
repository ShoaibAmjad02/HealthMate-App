import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav style={{ padding: "10px", background: "#0a9396", color: "#fff" }}>
      <h2>🏥 HealthMate</h2>
      <div>
        <Link to="/" style={{ marginRight: "10px", color: "white" }}>Upload</Link>
        <Link to="/summary" style={{ marginRight: "10px", color: "white" }}>Summary</Link>
        <Link to="/dashboard" style={{ color: "white" }}>Dashboard</Link>
      </div>
    </nav>
  );
}
