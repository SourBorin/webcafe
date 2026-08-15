import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav
      style={{
        backgroundColor: "#5C4033",
        padding: "15px",
        display: "flex",
        justifyContent: "center",
        gap: "20px",
      }}
    >
      <Link style={{ color: "white" }} to="/">
        Home
      </Link>

      <Link style={{ color: "white" }} to="/menu">
        Menu
      </Link>

      <Link style={{ color: "white" }} to="/about">
        About
      </Link>

      <Link style={{ color: "white" }} to="/contact">
        Contact
      </Link>

      <Link style={{ color: "white" }} to="/login">
        Login
      </Link>

      <Link style={{ color: "white" }} to="/dashboard">
        Dashboard
      </Link>
    </nav>
  );
}

export default Navbar;