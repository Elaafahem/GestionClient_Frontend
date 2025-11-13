import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

function FicheReparation() {
  const [demandes, setDemandes] = useState([]);
  const [piecesRechange, setPiecesRechange] = useState([]);
  const [formData, setFormData] = useState({
    dateRep: "",
    description: "",
    tarifHMO: "",
    tempsMO: "",
    pieceRechangeId: "",
    demandeReparationId: "",
  });

  const navigate = useNavigate();

  // Load demands on component mount
  useEffect(() => {
    const loadDemandes = async () => {
      try {
        const response = await axios.get("http://localhost:8000/api/demandereparations");
        setDemandes(response.data);
      } catch (error) {
        console.error("Erreur lors du chargement des demandes :", error);
      }
    };

    loadDemandes();
  }, []);

  // Load spare parts on component mount
  useEffect(() => {
    const loadPiecesRechange = async () => {
      try {
        const response = await axios.get("http://localhost:8000/api/pieces");
        setPiecesRechange(response.data);
      } catch (error) {
        console.error("Erreur lors du chargement des pièces :", error);
      }
    };

    loadPiecesRechange();
  }, []);

  // Update form data on field change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  // Submit the repair form
  const handleSubmit = async (e) => {
    e.preventDefault();

    const { dateRep, description, tarifHMO, tempsMO, pieceRechangeId, demandeReparationId } = formData;

    if (!dateRep || !description || !tarifHMO || !tempsMO || !pieceRechangeId || !demandeReparationId) {
      alert("Veuillez remplir tous les champs.");
      return;
    }

    const reparationData = {
      dateRep,
      description,
      tarifHMO: parseFloat(tarifHMO),
      tempsMO: parseFloat(tempsMO),
      pieceRechange: {
        id: parseInt(pieceRechangeId),
      },
      demandeReparation: {
        id: parseInt(demandeReparationId),
      },
    };

    try {
      await axios.post(
        `http://localhost:8090/reparation/associate/${demandeReparationId}`,
        reparationData
      );
      alert("Fiche de réparation ajoutée avec succès !");
      navigate("/listefichedereparation");
    } catch (error) {
      console.error("Erreur lors de l'ajout de la réparation :", error.response?.data || error.message);
      alert("Une erreur est survenue lors de l'ajout de la réparation.");
    }
  };

  return (
    <div className="container mt-5">
      <div className="card shadow-lg">
        <div className="card-header bg-primary text-white">
          <h2 className="text-center">📋 Ajouter une Fiche de Réparation</h2>
        </div>
        <div className="card-body">
          <form onSubmit={handleSubmit}>
            {/* Select a demand */}
            <div className="mb-4">
              <label htmlFor="demandeReparationId" className="form-label">
                Sélectionnez une Demande
              </label>
              <select
                id="demandeReparationId"
                name="demandeReparationId"
                className="form-select"
                onChange={handleChange}
                value={formData.demandeReparationId}
                required
              >
                <option value="">Choisir une demande</option>
                {demandes
                  .filter((demande) => demande.etat === "Terminée")
                  .map((demande) => (
                    <option key={demande.id} value={demande.id}>
                      {demande.client.nom} - {demande.appareil.numSerie}
                    </option>
                  ))}
              </select>
            </div>

            {/* Date of repair */}
            <div className="mb-4">
              <label htmlFor="dateRep" className="form-label">
                Date de Réparation 🗓️
              </label>
              <input
                type="date"
                id="dateRep"
                name="dateRep"
                className="form-control"
                onChange={handleChange}
                value={formData.dateRep}
                required
              />
            </div>

            {/* Used piece */}
            <div className="mb-4">
              <label htmlFor="pieceRechangeId" className="form-label">
                Pièce Utilisée 🛠️
              </label>
              <select
                id="pieceRechangeId"
                name="pieceRechangeId"
                className="form-select"
                onChange={handleChange}
                value={formData.pieceRechangeId}
                required
              >
                <option value="">Choisir une pièce</option>
                {piecesRechange.map((piece) => (
                  <option key={piece.id} value={piece.id}>
                    {piece.nom} - Code: {piece.code}
                  </option>
                ))}
              </select>
            </div>

            {/* Labor time */}
            <div className="mb-4">
              <label htmlFor="tempsMO" className="form-label">
                Temps de Main d'Œuvre (en heures) ⏱️
              </label>
              <input
                type="number"
                id="tempsMO"
                name="tempsMO"
                className="form-control"
                onChange={handleChange}
                value={formData.tempsMO}
                required
              />
            </div>

            {/* Labor tariff */}
            <div className="mb-4">
              <label htmlFor="tarifHMO" className="form-label">
                Tarif Horaire Main d'Œuvre 💰
              </label>
              <input
                type="number"
                step="0.01"
                id="tarifHMO"
                name="tarifHMO"
                className="form-control"
                onChange={handleChange}
                value={formData.tarifHMO}
                required
              />
            </div>

            {/* Repair description */}
            <div className="mb-4">
              <label htmlFor="description" className="form-label">
                Description de la Réparation 📝
              </label>
              <textarea
                id="description"
                name="description"
                className="form-control"
                rows="4"
                onChange={handleChange}
                value={formData.description}
                required
              ></textarea>
            </div>

            {/* Submit button */}
            <div className="d-grid">
              <button type="submit" className="btn btn-success">
                ✅ Enregistrer la Réparation
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default FicheReparation;
