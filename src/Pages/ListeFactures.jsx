import React, { useState, useEffect } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import axios from "axios";
import { PDFDownloadLink } from '@react-pdf/renderer';
import Facturepdf from '../PdfManipulation/Facturepdf';

export default function ListeFactures() {
  const [factures, setFactures] = useState([]);
  const role = localStorage.getItem('role'); // Récupérer le rôle de l'utilisateur connecté

  // Charger les factures au montage du composant
  useEffect(() => {
    loadFactures();
  }, []);

  const loadFactures = async () => {
    try {
      const response = await axios.get("http://localhost:8000/api/factures");
      setFactures(response.data || []);
    } catch (error) {
      console.error("Erreur lors du chargement des factures :", error);
    }
  };

  const deleteFacture = async (id) => {
    try {
      await axios.delete(`http://localhost:8090/facture/${id}`);
      loadFactures(); // Recharger la liste après suppression
    } catch (error) {
      console.error("Erreur lors de la suppression de la facture :", error);
    }
  };

  return (
    <div className="container mt-5">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="text-primary">📄 Liste des Factures</h2>
      </div>

      <div className="row">
        {factures.length > 0 ? (
          factures.map((facture) => (
            <div className="col-md-6 col-lg-4 mb-4" key={facture.id}>
              <div className="card shadow-sm border-0">
                <div className="card-header bg-light text-dark">
                  <h5 className="card-title mb-0">
                    <strong>Facture N°{facture.id}</strong>
                  </h5>
                </div>
                <div className="card-body">
                  <p><strong>Date :</strong> {new Date(facture.date).toLocaleDateString()}</p>
                  <p><strong>Montant Total :</strong> {facture.montantTotal} TND</p>

                  {/* Détails de la réparation */}
                  <h6 className="text-info">Détails de la Réparation :</h6>
                  <p><strong>Description :</strong> {facture.reparation.description}</p>
                  <p><strong>Tarif HMO :</strong> {facture.reparation.tarifHMO} TND</p>
                  <p><strong>Temps MO :</strong> {facture.reparation.tempsMO} heures</p>
                  <p><strong>Pièce de Rechange :</strong> {facture.reparation.pieceRechange.nom}</p>

                  {/* Informations du client */}
                  <h6 className="text-info">Informations Client :</h6>
                  <p><strong>Client :</strong> {facture.reparation.demandeReparation.client.nom}</p>
                  <p><strong>Adresse :</strong> {facture.reparation.demandeReparation.client.adresse}</p>
                  <p><strong>Téléphone :</strong> {facture.reparation.demandeReparation.client.numTel}</p>

                  {/* Informations sur l'appareil */}
                  <h6 className="text-info">Informations Appareil :</h6>
                  <p><strong>Numéro Série :</strong> {facture.reparation.demandeReparation.appareil.numSerie}</p>

                  {/* Boutons d'action */}
                  <div className="d-flex justify-content-between">
                    {/* Bouton pour imprimer */}
                    <PDFDownloadLink
                      document={<Facturepdf factureData={facture} />}
                      fileName={`facture_${facture.id}.pdf`}
                      className="btn btn-success btn-sm"
                    >
                      {({ loading }) => (loading ? 'Chargement...' : 'Imprimer Facture')}
                    </PDFDownloadLink>

                    {/* Bouton pour supprimer - Visible uniquement pour l'Administrateur */}
                    {role === "Administrateur" && (
                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => deleteFacture(facture.id)}
                      >
                        Supprimer
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="col-12 text-center">
            <h4 className="text-secondary">Aucune facture disponible.</h4>
          </div>
        )}
      </div>
    </div>
  );
}
