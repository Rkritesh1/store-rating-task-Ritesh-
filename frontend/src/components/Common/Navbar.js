import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Navbar.css';

const Navbar = ({ user }) => {
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        navigate('/login');
    };

    return (
        <nav className="navbar">
            <div className="navbar-container">
                <div className="navbar-brand">
                    <p className="navbar-tag">Operations Console</p>
                    <h2 className="navbar-logo">Store Rating Platform</h2>
                </div>
                <div className="navbar-right">
                    <div className="navbar-user">
                        <span className="user-name">{user.name}</span>
                        <span className="user-role">{user.role.replace('_', ' ')}</span>
                    </div>
                    <button onClick={handleLogout} className="btn-logout">
                        Sign Out
                    </button>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
