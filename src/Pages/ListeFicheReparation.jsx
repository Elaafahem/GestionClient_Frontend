import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';

const ListeFicheReparation = () => {
    const [reparations, setReparations] = useState([]);
    const role = localStorage.getItem('role'); // Récupérer le rôle de l'utilisateur connecté

    useEffect(() => {
        loadReparations();
    }, []);

    const loadReparations = async () => {
        try {
            const response = await axios.get("http://localhost:8000/api/reparations");
            setReparations(response.data);
        } catch (error) {
            console.error("Erreur lors du chargement des réparations :", error);
        }
    };

    const deleteReparation = async (id) => {
        try {
            await axios.delete(`http://localhost:8090/reparation/${id}`);
            loadReparations();
        } catch (error) {
            console.error("Erreur lors de la suppression de la réparation :", error);
        }
    };

    return (
        <div className="container mt-5">
            {/* Header Section */}
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h2 className="text-primary">📋 Liste des Fiches de Réparation</h2>

                {/* Le bouton "Ajouter Fiche" est visible uniquement pour l'Administrateur et le Chef Atelier */}
                {(role === "Administrateur" || role === "Chef_Atelier") && (
                    <Link className="btn btn-primary" to="/fichedereparation">
                        <i className="bi bi-plus-circle"></i> Ajouter Fiche
                    </Link>
                )}
            </div>

            {/* List of Reparations */}
            <div className="row">
                {reparations.length > 0 ? (
                    reparations.map(reparation => (
                        <div className="col-md-6 col-lg-4 mb-4" key={reparation.id}>
                            <div className="card shadow border-0">
                                <div className="card-body">
                                    {/* Title */}
                                    <h5 className="card-title text-uppercase text-info">
                                        Réparation ID: {reparation.id}
                                    </h5>

                                    {/* Details */}
                                    <div className="mb-3">
                                        <p className="mb-1">
                                            <strong>Date de Réparation :</strong> {new Date(reparation.dateRep).toLocaleDateString()}
                                        </p>
                                        <p className="mb-1">
                                            <strong>Description :</strong> {reparation.description}
                                        </p>
                                        <p className="mb-1">
                                            <strong>Tarif HMO :</strong> {reparation.tarifHMO} TND
                                        </p>
                                        <p className="mb-1">
                                            <strong>Temps MO :</strong> {reparation.tempsMO} heures
                                        </p>
                                    </div>

                                    {/* Action Buttons */}
                                    <div className="d-flex justify-content-between">
                                        {/* Create Invoice Button - Visible for Administrators and Chargee Clientele */}
                                        {(role === "Administrateur" || role === "Chargee_Clientele") && (
                                            <Link to={`/facture/${reparation.id}`} className="btn btn-outline-success btn-sm">
                                                💳 Créer Facture
                                            </Link>
                                        )}

                                        {/* Delete Button - Visible only for Administrators */}
                                        {role === "Administrateur" && (
                                            <button 
                                                className="btn btn-outline-danger btn-sm"
                                                onClick={() => deleteReparation(reparation.id)}
                                            >
                                                🗑️ Supprimer
                                            </button>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="text-center">
                        <h4 className="text-secondary">Aucune fiche de réparation trouvée.</h4>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ListeFicheReparation;
