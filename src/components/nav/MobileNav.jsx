// src/components/nav/MobileNav.jsx
import React from 'react';
import { useLocation, Link } from 'react-router-dom';
import {
  FaHome,
  FaUsers,
  FaPlusCircle,
  FaUserCircle,
  FaSignOutAlt
} from 'react-icons/fa';
import { useUserDetails } from '../../shared/hooks/useUserDetails';

const tabs = [
  { to: '/', icon: <FaHome size={24} />, label: 'Inicio' },
  { to: '/community/create-community', icon: <FaPlusCircle size={24} />, label: 'Crear' },
];

function MobileNav() {
  const { isAuthenticated, user, logout } = useUserDetails();
  const { pathname } = useLocation();

  return (
    <nav className="d-flex justify-content-around align-items-center fixed-bottom bg-white border-top shadow-sm py-2 fade-in">
      {tabs.map(({ to, icon, label }) => (
        <Link
          key={to}
          to={to}
          className={`d-flex flex-column align-items-center text-decoration-none ${
            pathname === to ? 'text-primary' : 'text-muted'
          }`}
        >
          {icon}
          <small className="mt-1">{label}</small>
        </Link>
      ))}

      {isAuthenticated && (
        <>
          <Link
            to="/profile"
            className={`d-flex flex-column align-items-center text-decoration-none ${
              pathname === '/profile' ? 'text-primary' : 'text-muted'
            }`}
          >
            {user.profilePicture ? (
              <img
                src={user.profilePicture}
                alt="Perfil"
                className="rounded-circle"
                style={{ width: 24, height: 24, objectFit: 'cover' }}
              />
            ) : (
              <FaUserCircle size={24} />
            )}
            <small className="mt-1">Perfil</small>
          </Link>
          <button
            onClick={logout}
            className="d-flex flex-column align-items-center btn btn-link text-muted p-0"
          >
            <FaSignOutAlt size={24} />
            <small className="mt-1">Salir</small>
          </button>
        </>
      )}
    </nav>
  );
}

export default React.memo(MobileNav);
