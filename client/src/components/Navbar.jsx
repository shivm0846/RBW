import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="navbar">
      <h1 className="logo">Paint & Polish Contractor</h1>
      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/gallery">Gallery</Link>
        <Link to="/team">Our Team</Link>
        <Link to="/contact">Contact</Link>
      </div>
    </nav>
  );
}
