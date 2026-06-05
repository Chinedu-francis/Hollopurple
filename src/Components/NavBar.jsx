import { Link } from "react-router-dom";
import '../Css/Navbar.css';

function NavBar() {
    return <nav className="navbar">
        <div className="navbar-brand">
            <Link to="/">GideonTv</Link>
        </div>
        <div className="navbar-links">
            <Link to="/" className="nav-Link">Home</Link>
            <Link to="/Favorites" className="nav-Link">Favourites</Link>
        </div>
    </nav>
}

export default NavBar
