import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css"; // Import the DatePicker CSS

function Factureparid() {
  const { reparationId } = useParams(); // Récupération de l'ID de la réparation depuis l'URL
  const [reparations, setReparations] = useState([]);
  const [selectedReparation, setSelectedReparation] = useState(null);
  const [factureData, setFactureData] = useState({
    dateFacture: new Date(), // Set initial value to current date
    montantTotal: 0,
  });
  const [errorMessage, setErrorMessage] = useState(""); // Gestion des erreurs
  const navigate = useNavigate();

  // Charger les réparations depuis l'API
  useEffect(() => {
    const loadReparations = async () => {
      try {
        const response = await axios.get("http://localhost:8000/api/reparations");
        setReparations(response.data || []);

        // Préremplir la réparation si un ID est présent dans l'URL
        if (reparationId) {
          const preSelectedReparation = response.data.find(
            (r) => r.id.toString() === reparationId
          );
          if (preSelectedReparation) {
            setSelectedReparation(preSelectedReparation);
            const total = calculateTotal(preSelectedReparation);
            setFactureData({ ...factureData, montantTotal: total });
          }
        }
      } catch (error) {
        console.error("Erreur lors du chargement des réparations :", error);
        setErrorMessage("Impossible de charger les réparations.");
      }
    };
    loadReparations();
  }, [reparationId]);

  // Calculer le montant total
  const calculateTotal = (reparation) => {
    if (!reparation) return 0;

    const pieceRechangeTotal = reparation.pieceRechange?.prixAchat || 0;
    const mainDOeuvreTotal =
      reparation.tarifHMO && reparation.tempsMO
        ? reparation.tarifHMO * reparation.tempsMO
        : 0;

    const total = pieceRechangeTotal + mainDOeuvreTotal;
    return total;
  };

  // Gérer la sélection de la réparation
  const handleReparationChange = (e) => {
    const reparationId = e.target.value;
    const selected = reparations.find((r) => r.id.toString() === reparationId);
    setSelectedReparation(selected);

    if (selected) {
      const total = calculateTotal(selected);
      setFactureData({ ...factureData, montantTotal: total });
    }
  };

  // Gérer la soumission du formulaire
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!selectedReparation) {
      setErrorMessage("Veuillez sélectionner une réparation.");
      return;
    }

    const dataToSend = {
      reparation: { id: selectedReparation.id },
      dateFacture: factureData.dateFacture.toISOString().split('T')[0], // Convert to YYYY-MM-DD format
      montantTotal: factureData.montantTotal,
    };

    try {
      await axios.post("http://localhost:8000/api/factures", dataToSend);
      navigate("/listefactures");
    } catch (error) {
      console.error("Erreur lors de la création de la facture :", error.response?.data || error.message);
      setErrorMessage("Une erreur est survenue lors de la création de la facture.");
    }
  };

  // Gérer les changements dans les champs
  const handleChange = (date) => {
    setFactureData({ ...factureData, dateFacture: date });
  };

  return (
    <div className="container mt-5">
      <div className="card shadow">
        <div className="card-header bg-primary text-white">
          <h2>Créer une Facture (par ID) <span role="img" aria-label="invoice">📝</span></h2>
        </div>
        <div className="card-body">
          {errorMessage && (
            <div className="alert alert-danger" role="alert">
              {errorMessage}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            {/* Sélection de la réparation */}
            <div className="mb-4">
              <label htmlFor="reparationSelect" className="form-label fw-bold">
                Sélectionnez une Réparation <span role="img" aria-label="wrench">🔧</span>
              </label>
              <select
                id="reparationSelect"
                className="form-select"
                onChange={handleReparationChange}
                value={selectedReparation ? selectedReparation.id : ""}
                required
              >
                <option value="">Choisir une réparation</option>
                {reparations.map((rep) => {
                  const demande = rep?.demandeReparation;
                  const client = demande?.client;
                  const appareil = demande?.appareil;

                  if (!demande || !client || !appareil) {
                    return null;
                  }

                  return (
                    <option key={rep.id} value={rep.id}>
                      {client.nom} - {appareil.numSerie}
                    </option>
                  );
                })}
              </select>
            </div>

            {/* Date de la facture */}
            <div className="mb-4">
              <label htmlFor="dateFacture" className="form-label fw-bold">
                Date de la Facture <span role="img" aria-label="calendar">📅</span>
              </label>
              <DatePicker
                id="dateFacture"
                selected={factureData.dateFacture}
                onChange={handleChange}
                className="form-control"
                required
              />
            </div>

            {/* Montant total */}
            <div className="mb-4">
              <label htmlFor="montantTotal" className="form-label fw-bold">
                Montant Total (calculé) <span role="img" aria-label="money">💵</span>
              </label>
              <input
                type="text"
                id="montantTotal"
                name="montantTotal"
                className="form-control"
                value={factureData.montantTotal}
                readOnly
              />
            </div>

            {/* Bouton Soumettre */}
            <div className="d-flex justify-content-between">
              <button
                type="submit"
                className="btn btn-success btn-lg"
                disabled={!selectedReparation || !factureData.dateFacture}
              >
                Enregistrer la Facture <span role="img" aria-label="floppy disk">💾</span>
              </button>
              <button
                type="button"
                className="btn btn-secondary btn-lg"
                onClick={() => navigate("/listefactures")}
              >
                Annuler <span role="img" aria-label="x mark">❌</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Factureparid;
