import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav>
      <div>
        <Link to="/">VaultofCodes</Link>
      </div>

      <div>
        <Link to="/about">About Us</Link>
        <Link to="/careers">Careers</Link>
      </div>
    </nav>
  );
}

export default Navbar;