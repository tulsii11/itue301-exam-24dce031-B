import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="nav-inner">
        <span className="logo">➕ MedCare Plus</span>
        <div className="nav-links">
          <Link to="/" className="nav-pill">Home</Link>
          <Link to="/doctors" className="nav-pill">Doctors</Link>
          <Link to="/booking" className="nav-pill">Booking</Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;