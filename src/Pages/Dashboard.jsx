import React, { useEffect, useState } from 'react';
import axios from 'axios';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Link } from 'react-router-dom';

const Dashboard = () => {
    const [demandesCount, setDemandesCount] = useState(0);
    const [reparationsCount, setReparationsCount] = useState(0);
    const [clientsCount, setClientsCount] = useState(0);
    const [appareilsCount, setAppareilsCount] = useState(0);

    useEffect(() => {
        const fetchCounts = async () => {
            try {
                const demandesResponse = await axios.get("http://localhost:8090/demandes-reparation1");
                setDemandesCount(demandesResponse.data.length);

                const reparationsResponse = await axios.get("http://localhost:8090/reparations");
                setReparationsCount(reparationsResponse.data.length);

                const clientsResponse = await axios.get("http://localhost:8090/clients");
                setClientsCount(clientsResponse.data.length);

                const appareilsResponse = await axios.get("http://localhost:8090/appareils");
                setAppareilsCount(appareilsResponse.data.length);
            } catch (error) {
                console.error("Erreur lors du chargement des données :", error);
            }
        };

        fetchCounts();
    }, []);

    return (
        <div className="container mt-5">
            <h2 className="text-center mb-4">Tableau de Bord <span role="img" aria-label="chart with upward trend">📊</span></h2>
            <div className="row">
                <div className="col-md-3 mb-4">
                    <div className="card text-white bg-primary h-100">
                        <div className="card-body d-flex flex-column justify-content-between">
                            <div>
                                <h5 className="card-title">Demandes de Réparation <span role="img" aria-label="wrench">🔧</span></h5>
                                <p className="card-text display-4">{demandesCount}</p>
                            </div>
                            <Link to="/Listedemande" className="btn btn-light mt-auto">Voir Détails</Link>
                        </div>
                    </div>
                </div>
                <div className="col-md-3 mb-4">
                    <div className="card text-white bg-success h-100">
                        <div className="card-body d-flex flex-column justify-content-between">
                            <div>
                                <h5 className="card-title">Fiches de Réparation <span role="img" aria-label="clipboard">📋</span></h5>
                                <p className="card-text display-4">{reparationsCount}</p>
                            </div>
                            <Link to="/ListeFicheDeReparation" className="btn btn-light mt-auto">Voir Détails</Link>
                        </div>
                    </div>
                </div>
                <div className="col-md-3 mb-4">
                    <div className="card text-white bg-warning h-100">
                        <div className="card-body d-flex flex-column justify-content-between">
                            <div>
                                <h5 className="card-title">Clients <span role="img" aria-label="customer">👥</span></h5>
                                <p className="card-text display-4">{clientsCount}</p>
                            </div>
                            <Link to="/Clients" className="btn btn-light mt-auto">Voir Détails</Link>
                        </div>
                    </div>
                </div>
                <div className="col-md-3 mb-4">
                    <div className="card text-white bg-danger h-100">
                        <div className="card-body d-flex flex-column justify-content-between">
                            <div>
                                <h5 className="card-title">Appareils <span role="img" aria-label="laptop">💻</span></h5>
                                <p className="card-text display-4">{appareilsCount}</p>
                            </div>
                            <Link to="/Appareils" className="btn btn-light mt-auto">Voir Détails</Link>
                        </div>
                    </div>
                </div>
            </div>
            {/* You can add other sections here, like charts or statistics */}
        </div>
    );
};

export default Dashboard;
