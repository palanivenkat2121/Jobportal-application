
import { Link } from 'react-router-dom';
import './Navbar.css';

function Navbar({ isLoggedIn, role, onLogout }) {

    return (
        <nav className="navbar">

            <h2>JobPortal</h2>

            <div className="nav-links">

                <Link to="/">Home</Link>
                <Link to="/jobs">Jobs</Link>

                {isLoggedIn ? (
                    <>
                        <Link to="/applications">My Applications</Link>
                        <Link to="/profile">Profile</Link>
                        <Link to="/interviews">Interviews</Link>

                        {/* Show only for ADMIN */}
                        {role === 'ADMIN' && (
                            <Link to="/admin">Admin Dashboard</Link>
                        )}

                        <button onClick={onLogout}>
                            Logout
                        </button>
                    </>
                ) : (
                    <>
                        <Link to="/login">Login</Link>
                        <Link to="/register">Register</Link>
                    </>
                )}

            </div>

        </nav>
    );
}

export default Navbar;
