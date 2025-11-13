import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Link, useNavigate, useLocation } from 'react-router-dom';

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();

  // Routes where the Navbar should NOT appear
  const hideNavbarRoutes = ["/", "/login", "/register"];

  // Get the role from localStorage
  const role = localStorage.getItem('role'); // Example: "Administrateur", "Chef_Atelier", "Chargee_Clientele"

  const handleLogout = () => {
    // Clear session data
    localStorage.removeItem('role');
    localStorage.removeItem('username');
    navigate('/'); // Redirect to the login page
  };

  // Check if the current route is in the list of routes where the Navbar should be hidden
  if (hideNavbarRoutes.includes(location.pathname)) {
    return null; // Do not render the Navbar
  }

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container-fluid">
        <Link className="navbar-brand" to="/">Gest Réparation</Link>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            {/* Dashboard - Always visible */}
            <li className="nav-item">
              <Link className="nav-link active" aria-current="page" to="/dashboard">Dashboard</Link>
            </li>

            {/* Dropdown for Lists */}
            <li className="nav-item dropdown">
              <Link
                className="nav-link dropdown-toggle"
                to="/"
                id="navbarDropdown"
                role="button"
                data-bs-toggle="dropdown"
                aria-expanded="false"
              >
                Listes
              </Link>
              <ul className="dropdown-menu" aria-labelledby="navbarDropdown">
                {/* Liste des Clients */}
                <li><Link className="dropdown-item" to="/Clients">Liste des Clients</Link></li>

                {/* Liste des Appareils */}
                <li><Link className="dropdown-item" to="/Appareils">Liste des Appareils</Link></li>

                {/* Liste des Demandes */}
                <li><Link className="dropdown-item" to="/Listedemande">Liste des Demandes</Link></li>

                {/* Liste Fiche de Réparation */}
                <li><Link className="dropdown-item" to="/listefichedereparation">Liste Fiche de Réparation</Link></li>

                {/* Liste Factures */}
                {(role === "Administrateur" || role === "Chargee_Clientele") && (
                  <li><Link className="dropdown-item" to="/listefactures">Liste Factures</Link></li>
                )}
              </ul>
            </li>

            {/* Demande de Réparation */}
            {(role === "Administrateur" || role === "Chargee_Clientele") && (
              <li className="nav-item">
                <Link className="nav-link" to="/Demandereparation">Demande de Réparation</Link>
              </li>
            )}

            {/* Fiche de Réparation */}
            {(role === "Administrateur" || role === "Chef_Atelier") && (
              <li className="nav-item">
                <Link className="nav-link" to="/fichedereparation">Fiche de Réparation</Link>
              </li>
            )}

            {/* Facturation */}
            {(role === "Administrateur" || role === "Chargee_Clientele") && (
              <li className="nav-item">
                <Link className="nav-link" to="/facture">Facturation</Link>
              </li>
            )}
          </ul>
          {/* Logout Button */}
          <button className="btn btn-outline-light" onClick={handleLogout}>Log Out</button>
        </div>
      </div>
    </nav>
  );
}