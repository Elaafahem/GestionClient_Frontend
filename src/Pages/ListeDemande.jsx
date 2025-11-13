import React, { useState, useEffect } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import axios from "axios";
import { Link, useNavigate } from 'react-router-dom';
import { PDFDownloadLink } from '@react-pdf/renderer';

import ExemplairePdf from '../PdfManipulation/ExemplairePdf';
import DemandeReparation from './DemandeReparation';

export default function ListeDemande() {
  const [demandes, setDemandes] = useState([]);
  const role = localStorage.getItem('role'); // Récupération du rôle
  const navigate = useNavigate(); // Utilisation de useNavigate

  useEffect(() => {
    loadDemandes();
  }, []);

  const loadDemandes = async () => {
    try {
      const result = await axios.get("http://localhost:8000/api/demandereparations");
      setDemandes(result.data);
    } catch (error) {
      console.error("Erreur lors du chargement des demandes :", error);
    }
  };

  const deleteDemande = async (id) => {
    try {
      await axios.delete(`http://localhost:8000/api/demandereparations/${id}`);
      loadDemandes();
    } catch (error) {
      console.error("Erreur lors de la suppression de la demande :", error);
    }
  };

  const updateEtatToIrreparable = async (id) => {
    try {
      await axios.put(`http://localhost:8000/api/demandereparations/${id}`, {
        etat: "Irréparable"
      });
      loadDemandes();
    } catch (error) {
      console.error("Erreur lors de la mise à jour de l'état :", error);
    }
  };

  const updateEtatToTerminee = async (id) => {
    try {
      await axios.put(`http://localhost:8000/api/demandereparations/${id}`, {
        etat: "Terminée"
      });
      // Redirige vers la page de création de fiche de réparation après la mise à jour
      navigate(`/fichedereparation/${id}`);
    } catch (error) {
      console.error("Erreur lors de la mise à jour de l'état :", error);
    }
  };
  

  return (
    <div className="container mt-5">
      {/* Header Section */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="text-primary">📋 Liste des Demandes de Réparation</h2>
        <Link className="btn btn-primary" to="/Demandereparation">
          <i className="bi bi-plus-circle"></i> Ajouter Demande
        </Link>
      </div>

      {/* List of Demandes */}
      <div className="row">
        {demandes.map(demande => (
          <div className="col-md-6 col-lg-4 mb-4" key={demande.id}>
            <div className="card shadow border-0">
              <div className="card-body">
                {/* Title */}
                <h5 className="card-title text-uppercase text-info">
                  {demande.client.nom}
                </h5>

                {/* Details */}
                <div className="mb-3">
                  <p className="mb-1"><strong>Numéro de Série :</strong> {demande.appareil.numSerie}</p>
                  <p className="mb-1"><strong>Date de Dépôt :</strong> {new Date(demande.dateDepotAppareil).toLocaleDateString()}</p>
                  <p className="mb-1"><strong>État :</strong> 
                    <span 
                      className={`badge ms-2 ${demande.etat === 'En cours' ? 'bg-warning' 
                        : demande.etat === 'Irréparable' ? 'bg-danger' 
                        : 'bg-success'}`}
                    >
                      {demande.etat}
                    </span>
                  </p>
                </div>

                {/* PDF Download */}
                <PDFDownloadLink 
                  document={<ExemplairePdf demande={demande} />} 
                  fileName={`demande_reparation_${demande.id}.pdf`}
                  className="btn btn-outline-success btn-sm mb-2 w-100"
                >
                  {({ loading }) => (loading ? 'Chargement...' : '📄 Imprimer')}
                </PDFDownloadLink>

                {/* Action Buttons */}
                {role !== "Chargee_Clientele" && (
  <div className="d-flex justify-content-between">
    <button 
      className="btn btn-warning btn-sm"
      onClick={() => updateEtatToIrreparable(demande.id)}
    >
      🔧 Irréparable
    </button>
    <button 
      className="btn btn-primary btn-sm"
      onClick={() => updateEtatToTerminee(demande.id)}
    >
      ✅ Terminée
    </button>
    {role === "Administrateur" && (
      <button 
        className="btn btn-danger btn-sm"
        onClick={() => deleteDemande(demande.id)}
      >
        🗑️ Supprimer
      </button>
    )}
  </div>
)}

                  
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
