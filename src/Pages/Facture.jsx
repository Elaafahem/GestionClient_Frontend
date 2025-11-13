import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

function Facture() {
  const [reparations, setReparations] = useState([]);
  const [selectedReparation, setSelectedReparation] = useState(null);
  const [factureData, setFactureData] = useState({
    dateFacture: "",
    montantTotal: 0,
  });
  const navigate = useNavigate();

  // Charger les réparations depuis l'API
  useEffect(() => {
    const loadReparations = async () => {
      try {
        console.log("Chargement des réparations...");
        const response = await axios.get("http://localhost:8000/api/reparations");
        console.log("Réparations récupérées :", response.data);
        setReparations(response.data || []);
      } catch (error) {
        console.error("Erreur lors du chargement des réparations :", error);
      }
    };
    loadReparations();
  }, []);

  // Calculer le montant total
  const calculateTotal = (reparation) => {
    if (!reparation) return 0;

    const pieceRechangeTotal = reparation.pieceRechange?.prixTTC || 0;
    const mainDOeuvreTotal =
      reparation.tarifHMO && reparation.tempsMO
        ? reparation.tarifHMO * reparation.tempsMO
        : 0;

    const total = pieceRechangeTotal + mainDOeuvreTotal;
    console.log("Montant total calculé :", total);
    return total;
  };

  // Gérer la sélection de la réparation
  const handleReparationChange = (e) => {
    const reparationId = e.target.value;
    console.log("Réparation sélectionnée (ID) :", reparationId);

    const selected = reparations.find((r) => r.id.toString() === reparationId);
    console.log("Détails de la réparation sélectionnée :", selected);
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
      alert("Veuillez sélectionner une réparation.");
      return;
    }

    const dataToSend = {
      reparation: { id: selectedReparation.id },
      dateFacture: factureData.dateFacture,
      montantTotal: factureData.montantTotal,
    };

    console.log("Données envoyées pour la facture :", dataToSend);

    try {
      const response = await axios.post("http://localhost:8000/api/factures", dataToSend);
      console.log("Réponse du serveur :", response.data);

      navigate("/listefactures");
    } catch (error) {
      console.error("Erreur lors de la création de la facture :", error.response?.data || error.message);
    }
  };

  // Gérer les changements dans les champs
  const handleChange = (e) => {
    const { name, value } = e.target;
    console.log(`Champ modifié : ${name} = ${value}`);
    setFactureData({ ...factureData, [name]: value });
  };

  return (
    <div className="container mt-5">
      <div className="card shadow">
        <div className="card-header bg-primary text-white">
          <h2>Créer une Facture 📝</h2>
        </div>
        <div className="card-body">
          <form onSubmit={handleSubmit}>
            {/* Sélection de la réparation */}
            <div className="mb-3">
              <label htmlFor="reparationSelect" className="form-label">
                Sélectionnez une Réparation 🔧
              </label>
              <select
                id="reparationSelect"
                className="form-select"
                onChange={handleReparationChange}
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
            <div className="mb-3">
              <label htmlFor="dateFacture" className="form-label">
                Date de la Facture 📅
              </label>
              <input
                type="date"
                id="dateFacture"
                name="dateFacture"
                className="form-control"
                onChange={handleChange}
                required
              />
            </div>

            {/* Montant total */}
            <div className="mb-3">
              <label htmlFor="montantTotal" className="form-label">
                Montant Total (calculé) 💵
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
            <button type="submit" className="btn btn-primary w-100">
              Enregistrer la Facture 💾
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Facture;
