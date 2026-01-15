import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar({ dark, setDark }) {
    return (
        <nav className="navbar">
            <h2 className="logo">Techglaz</h2>

            <div className="nav-links">
                <Link to="/">Home</Link>
                <Link to="/blogs">Blogs</Link>
                <Link to="/create-blog">Create Blog</Link>
                <Link to="/about">About</Link>
            </div>

            <button className="theme-toggle" onClick={() => setDark(!dark)}>
                {dark ? "☀️ Light" : "🌙 Dark"}
            </button>
        </nav>
    );
}

export default Navbar;