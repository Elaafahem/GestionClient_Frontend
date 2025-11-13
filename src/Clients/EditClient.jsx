import React, {useEffect, useState } from 'react';
import axios from 'axios';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Link, useNavigate , useParams} from 'react-router-dom';

export default function AddClient() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [client, setClient] = useState({
    nom: '',
    adresse: '',
    numTel: ''
  });

  const { nom, adresse, numTel } = client;

  
  const  onInputChange = (e) => {
    const { name, value } = e.target;
    setClient({ ...client, [name]: value });
  };
  useEffect(() => {
    loadClient();
  }, []);


  const loadClient = async () => {
    const result = await axios.get(`http://localhost:8090/clients/${id}`);
    setClient(result.data);
  };
  
  const onSubmit = async (e) => {
    e.preventDefault();
    if (!nom || !adresse || !numTel) {
      alert("Tous les champs doivent être remplis !");
      return;
    }
    try {
      await axios.put(`http://localhost:8090/client/${id}`, client);
      navigate('/Clients');
    } catch (error) {
      console.error("Erreur lors de la modification :", error);
    }
  };
  
  

  return (
    <div className="container d-flex justify-content-center align-items-center min-vh-100">
      <div className="card shadow-lg p-4" style={{ maxWidth: '500px', width: '100%' }}>
        <h2 className="text-center mb-4">Ajouter un Client</h2>
        <form onSubmit={(e) => onSubmit(e)} className="needs-validation" noValidate>
          <div className="form-group mb-3">
            <label htmlFor="nom" className="form-label">Nom</label>
            <input
              type="text"
              className="form-control"
              id="nom"
              name="nom"
              value={nom}
              onChange={(e) => onInputChange(e)}
              required
              placeholder="Entrez le nom du client"
            />
            <div className="invalid-feedback">Veuillez entrer un nom.</div>
          </div>
          <div className="form-group mb-3">
            <label htmlFor="adresse" className="form-label">Adresse</label>
            <input
              type="text"
              className="form-control"
              id="adresse"
              name="adresse"
              value={adresse}
              onChange={(e) => onInputChange(e)}
              required
              placeholder="Entrez l'adresse du client"
            />
            <div className="invalid-feedback">Veuillez entrer une adresse.</div>
          </div>
          <div className="form-group mb-3">
            <label htmlFor="numTel" className="form-label">Numéro de Téléphone</label>
            <input
              type="tel"
              className="form-control"
              id="numTel"
              name="numTel"
              value={numTel}
              onChange={(e) => onInputChange(e)}
              required
              placeholder="Entrez le numéro de téléphone"
            />
            <div className="invalid-feedback">Veuillez entrer un numéro de téléphone.</div>
          </div>
          <div className="d-flex justify-content-between">
            <button
              type="submit"
              className="btn btn-primary w-100 mt-3"
              style={{ transition: 'transform 0.2s' }}
              onMouseEnter={(e) => e.target.style.transform = 'scale(1.05)'}
              onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}>
              Modifier Client
            </button>
            <Link
              className="btn btn-outline-danger w-100 mt-3 ms-2"
              to="/Clients"
              style={{ transition: 'transform 0.2s' }}
              onMouseEnter={(e) => e.target.style.transform = 'scale(1.05)'}
              onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}>
              Annuler
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}
