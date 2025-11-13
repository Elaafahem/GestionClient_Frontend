import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

function FicheReparation() {
  const { demandeReparationId } = useParams();
  const [demandes, setDemandes] = useState([]);
  const [piecesRechange, setPiecesRechange] = useState([]);
  const [formData, setFormData] = useState({
    dateRep: "",
    description: "",
    tarifHMO: "",
    tempsMO: "",
    pieceRechangeId: "",
    demandeReparationId: demandeReparationId || "",
  });

  const navigate = useNavigate();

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

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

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
    <div className="container mt-5 d-flex justify-content-center">
      <div className="p-4 shadow rounded border bg-light" style={{ width: "100%", maxWidth: "600px" }}>
        <h2 className="text-primary mb-4 text-center">📋 Fiche de Réparation</h2>
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label htmlFor="demandeReparationId" className="form-label">
              Sélectionnez une Demande Terminée
            </label>
            <select
              id="demandeReparationId"
              name="demandeReparationId"
              className="form-select"
              value={formData.demandeReparationId}
              onChange={handleChange}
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

          <div className="mb-4">
            <label htmlFor="dateRep" className="form-label">Date de Réparation</label>
            <div className="input-group">
              <span className="input-group-text">📅</span>
              <input
                type="date"
                id="dateRep"
                name="dateRep"
                className="form-control"
                value={formData.dateRep}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="mb-4">
            <label htmlFor="pieceRechangeId" className="form-label">Pièce Utilisée</label>
            <select
              id="pieceRechangeId"
              name="pieceRechangeId"
              className="form-select"
              value={formData.pieceRechangeId}
              onChange={handleChange}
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

          <div className="mb-4">
            <label htmlFor="tempsMO" className="form-label">Temps MO (heures)</label>
            <input
              type="number"
              id="tempsMO"
              name="tempsMO"
              className="form-control"
              value={formData.tempsMO}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-4">
            <label htmlFor="tarifHMO" className="form-label">Tarif Horaire (DT)</label>
            <input
              type="number"
              step="0.01"
              id="tarifHMO"
              name="tarifHMO"
              className="form-control"
              value={formData.tarifHMO}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-4">
            <label htmlFor="description" className="form-label">Description</label>
            <textarea
              id="description"
              name="description"
              rows="4"
              className="form-control"
              value={formData.description}
              onChange={handleChange}
              required
            ></textarea>
          </div>

          <button type="submit" className="btn btn-primary w-100">
            🛠️ Ajouter Réparation
          </button>
        </form>
      </div>
    </div>
  );
}

export default FicheReparation;
