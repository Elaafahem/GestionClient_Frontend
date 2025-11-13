import React, { useState, useEffect } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import axios from "axios";
import { Link } from 'react-router-dom';

export default function ListeAppareils() {
  const [appareils, setAppareils] = useState([]);
  const role = localStorage.getItem('role'); // Récupérer le rôle de l'utilisateur connecté

  useEffect(() => {
    loadAppareils();
  }, []);

  const loadAppareils = async () => {
    try {
      const result = await axios.get("http://localhost:8000/api/appareils");
      setAppareils(result.data);
    } catch (error) {
      console.error("Erreur lors du chargement des appareils :", error);
    }
  };

  const deleteAppareil = async (id) => {
    try {
      await axios.delete(`http://localhost:8000/api/appareils/${id}`);
      loadAppareils(); // Recharger la liste après suppression
    } catch (error) {
      console.error("Erreur lors de la suppression de l'appareil :", error);
    }
  };

  return (
    <div className="container mt-5">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>Liste des Appareils</h2>

        {/* Le bouton "Ajouter Appareil" n'est visible que pour l'Administrateur */}
        {(role === "Administrateur" || role === "Chargee_Clientele") && (
          <Link className="btn btn-primary" to="/Addappareil">Ajouter Appareil</Link>
        )}
      </div>
      <table className="table table-bordered table-hover">
        <thead className="table-dark">
          <tr>
            <th scope="col">ID</th>
            <th scope="col">Marque</th>
            <th scope="col">Modèle</th>
            <th scope="col">Numéro de Série</th>
            <th scope="col">Actions</th>
          </tr>
        </thead>
        <tbody>
          {appareils.map(appareil => (
            <tr key={appareil.id}>
              <td>{appareil.id}</td>
              <td>{appareil.marque}</td>
              <td>{appareil.modele}</td>
              <td>{appareil.numSerie}</td>
              <td>
                {/* Le bouton Modifier est visible pour l'Administrateur et la Chargée de Clientèle */}
                {(role === "Administrateur" || role === "Chargee_Clientele") && (
                  <Link className="btn btn-warning btn-sm me-2" to={`/EditAppareil/${appareil.id}`}>Modifier</Link>
                )}

                {/* Le bouton Supprimer est visible uniquement pour l'Administrateur */}
                {role === "Administrateur" && (
                  <button className="btn btn-danger btn-sm" onClick={() => deleteAppareil(appareil.id)}>Supprimer</button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
