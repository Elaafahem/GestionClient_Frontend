import React, { useState, useEffect } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import axios from "axios";
import { useParams, Link } from 'react-router-dom';

export default function ListeClients() {
  const [clients, setClients] = useState([]);
  const role = localStorage.getItem('role'); // Récupérer le rôle de l'utilisateur connecté

  useEffect(() => {
    loadClients();
  }, []);

  const loadClients = async () => {
    try {
      const result = await axios.get("http://localhost:8000/api/clients");
      setClients(result.data);
    } catch (error) {
      console.error("Erreur lors du chargement des clients :", error);
    }
  };

  const deleteClient = async (id) => {
    try {
      await axios.delete(`http://localhost:8090/client/${id}`);
      loadClients(); // Recharger la liste après suppression
    } catch (error) {
      console.error("Erreur lors de la suppression du client :", error);
    }
  };

  return (
    <div className="container mt-5">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>Liste des Clients</h2>

        {/* Le bouton "Ajouter Client" n'est visible que pour l'Administrateur */}
        {(role === "Administrateur" || role === "Chargee_Clientele") && (
          <Link className="btn btn-primary" to="/Addclient">Ajouter Client</Link>
        )}
      </div>
      <table className="table table-bordered table-hover">
        <thead className="table-dark">
          <tr>
            <th scope="col">ID</th>
            <th scope="col">Nom</th>
            <th scope="col">Adresse</th>
            <th scope="col">Téléphone</th>
            <th scope="col">Actions</th>
          </tr>
        </thead>
        <tbody>
          {clients.map(client => (
            <tr key={client.id}>
              <td>{client.id}</td>
              <td>{client.nom}</td>
              <td>{client.adresse}</td>
              <td>{client.numTel}</td>
              <td>
                {/* Le bouton Modifier est visible pour l'Administrateur et la Chargée de Clientèle */}
                {(role === "Administrateur" || role === "Chargee_Clientele") && (
                  <Link className="btn btn-warning btn-sm me-2" to={`/EditClient/${client.id}`}>Modifier</Link>
                )}

                {/* Le bouton Supprimer est visible uniquement pour l'Administrateur */}
                {role === "Administrateur" && (
                  <button className="btn btn-danger btn-sm" onClick={() => deleteClient(client.id)}>Supprimer</button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
