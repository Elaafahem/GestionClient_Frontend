import React, { useState } from 'react';
import axios from 'axios';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Link, useNavigate } from 'react-router-dom';

export default function AddAppareil() {
  const navigate = useNavigate();

  const [appareil, setAppareil] = useState({
    marque: '',
    modele: '',
    numSerie: ''
  });

  const { marque, modele, numSerie } = appareil;

  // Handle input changes
  const onInputChange = (e) => {
    const { name, value } = e.target;
    setAppareil({ ...appareil, [name]: value });
  };

  // Handle form submission
  const onSubmit = async (e) => {
    e.preventDefault();

    await axios.post('http://localhost:8000/api/appareils', appareil);
    navigate('/Appareils');

  };

  return (
    <div className="container d-flex justify-content-center align-items-center min-vh-100">
      <div className="card shadow-lg p-4" style={{ maxWidth: '500px', width: '100%' }}>
        <h2 className="text-center mb-4">Ajouter un Appareil</h2>
        <form onSubmit={(e) => onSubmit(e)} className="needs-validation" noValidate>
          <div className="form-group mb-3">
            <label htmlFor="marque" className="form-label">Marque</label>
            <input
              type="text"
              className="form-control"
              id="marque"
              name="marque"
              value={marque}
              onChange={(e) => onInputChange(e)}
              required
              placeholder="Entrez le marque du appareil"
            />
            <div className="invalid-feedback">Veuillez entrer un marque.</div>
          </div>
          <div className="form-group mb-3">
            <label htmlFor="modele" className="form-label">Modele</label>
            <input
              type="text"
              className="form-control"
              id="modele"
              name="modele"
              value={modele}
              onChange={(e) => onInputChange(e)}
              required
              placeholder="Entrez l'modele du appareil"
            />
            <div className="invalid-feedback">Veuillez entrer une modele.</div>
          </div>
          <div className="form-group mb-3">
            <label htmlFor="numSerie" className="form-label">Numéro de Serie</label>
            <input
              type="tel"
              className="form-control"
              id="numSerie"
              name="numSerie"
              value={numSerie}
              onChange={(e) => onInputChange(e)}
              required
              placeholder="Entrez le numéro de Serie"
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
              Ajouter Appareil
            </button>
            <Link
              className="btn btn-outline-danger w-100 mt-3 ms-2"
              to="/Appareils"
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
