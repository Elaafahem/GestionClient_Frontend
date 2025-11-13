import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { Container, Row, Col, Form, Button, Card } from "react-bootstrap";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

function DemandeReparation() {
  const [clients, setClients] = useState([]);
  const [selectedClient, setSelectedClient] = useState({});
  const [appareils, setAppareils] = useState([]);
  const [selectedAppareil, setSelectedAppareil] = useState({});
  const [demandeData, setDemandeData] = useState(() => {
    const savedData = localStorage.getItem("demandeData");
    const defaultData = {
      dateDepotAppareil: new Date(),
      datePrevueRep: new Date(),
      symptomesPannes: "",
      client: null,
      appareil: null,
    };
    if (savedData) {
      const parsedData = JSON.parse(savedData);
      return {
        ...parsedData,
        dateDepotAppareil: new Date(parsedData.dateDepotAppareil || defaultData.dateDepotAppareil),
        datePrevueRep: new Date(parsedData.datePrevueRep || defaultData.datePrevueRep),
      };
    }
    return defaultData;
  });

  const navigate = useNavigate();

  // Charger les clients
  useEffect(() => {
    const fetchClients = async () => {
      try {
        const response = await axios.get("http://localhost:8000/api/clients");
        setClients(response.data);
      } catch (error) {
        console.error("Erreur lors du chargement des clients :", error);
      }
    };
    fetchClients();
  }, []);

  // Charger les appareils
  useEffect(() => {
    const fetchAppareils = async () => {
      try {
        const response = await axios.get("http://localhost:8000/api/appareils");
        setAppareils(response.data);
      } catch (error) {
        console.error("Erreur lors du chargement des appareils :", error);
      }
    };
    fetchAppareils();
  }, []);

  // Gérer le changement des champs texte
  const handleChange = (e) => {
    const { name, value } = e.target;
    const updatedData = { ...demandeData, [name]: value };
    setDemandeData(updatedData);
    localStorage.setItem("demandeData", JSON.stringify(updatedData));
  };

  // Gérer la sélection d'un client
  const handleClientChange = (e) => {
    const clientId = e.target.value;
    const client = clients.find((c) => c.id.toString() === clientId);
    setSelectedClient(client);
    const updatedData = { ...demandeData, client: client ? { id: client.id } : null };
    setDemandeData(updatedData);
    localStorage.setItem("demandeData", JSON.stringify(updatedData));
  };

  // Gérer la sélection d'un appareil
  const handleAppareilChange = (e) => {
    const appareilId = e.target.value;
    const appareil = appareils.find((a) => a.id.toString() === appareilId);
    setSelectedAppareil(appareil);
    const updatedData = { ...demandeData, appareil: appareil ? { id: appareil.id } : null };
    setDemandeData(updatedData);
    localStorage.setItem("demandeData", JSON.stringify(updatedData));
  };

  // Gérer les changements de date
  const handleDateChange = (date, field) => {
    if (date instanceof Date && !isNaN(date)) {
      const updatedData = { ...demandeData, [field]: date };
      setDemandeData(updatedData);
      localStorage.setItem("demandeData", JSON.stringify(updatedData));
    } else {
      console.error("Date invalide :", date);
    }
  };

  // Soumettre la demande
  const handleSubmit = (e) => {
    e.preventDefault();
    axios
      .post("http://localhost:8000/api/demandereparations", demandeData)
      .then(() => {
        localStorage.removeItem("demandeData");
        navigate("/ListeDemande");
      })
      .catch((error) => {
        console.error("Erreur lors de l'ajout de la demande :", error);
        alert("Une erreur est survenue !");
      });
  };

  return (
    <Container className="mt-5">
      <Card className="shadow p-4 mb-5 bg-white rounded">
        <h2 className="text-center mb-4">Créer une Demande de Réparation</h2>
        <Form onSubmit={handleSubmit}>
          {/* Informations sur le client */}
          <h4 className="mb-3">Informations du Client</h4>
          <Form.Group controlId="clientSelect" className="mb-3">
            <Form.Label>Nom du Client</Form.Label>
            <Form.Control
              as="select"
              onChange={handleClientChange}
              required
              value={selectedClient.id || ""}
            >
              <option value="">Sélectionnez un client</option>
              {clients.map((client) => (
                <option key={client.id} value={client.id}>
                  {client.nom}
                </option>
              ))}
            </Form.Control>
          </Form.Group>
          <Row>
            <Col>
              <Form.Group controlId="clientAddress" className="mb-3">
                <Form.Label>Adresse</Form.Label>
                <Form.Control
                  type="text"
                  value={selectedClient.adresse || ""}
                  disabled
                />
              </Form.Group>
            </Col>
            <Col>
              <Form.Group controlId="clientPhone" className="mb-3">
                <Form.Label>Numéro de Téléphone</Form.Label>
                <Form.Control
                  type="text"
                  value={selectedClient.numTel || ""}
                  disabled
                />
              </Form.Group>
            </Col>
          </Row>
          <Button
            variant="outline-secondary"
            className="mb-3 w-100"
            onClick={() => navigate("/AddClient")}
          >
            ✨ Ajouter un Client
          </Button>

          {/* Informations sur l'appareil */}
          <h4 className="mb-3">Informations de l'Appareil</h4>
          <Form.Group controlId="appareilSelect" className="mb-3">
            <Form.Label>Numéro de Série</Form.Label>
            <Form.Control
              as="select"
              onChange={handleAppareilChange}
              required
              value={selectedAppareil.id || ""}
            >
              <option value="">Sélectionnez un appareil</option>
              {appareils.map((appareil) => (
                <option key={appareil.id} value={appareil.id}>
                  {appareil.numSerie}
                </option>
              ))}
            </Form.Control>
          </Form.Group>
          <Row>
            <Col>
              <Form.Group controlId="appareilMarque" className="mb-3">
                <Form.Label>Marque</Form.Label>
                <Form.Control
                  type="text"
                  value={selectedAppareil.marque || ""}
                  disabled
                />
              </Form.Group>
            </Col>
            <Col>
              <Form.Group controlId="appareilModele" className="mb-3">
                <Form.Label>Modèle</Form.Label>
                <Form.Control
                  type="text"
                  value={selectedAppareil.modele || ""}
                  disabled
                />
              </Form.Group>
            </Col>
          </Row>
          <Button
            variant="outline-secondary"
            className="mb-3 w-100"
            onClick={() => navigate("/AddAppareil")}
          >
            ✨ Ajouter un Appareil
          </Button>

          {/* Détails de la réparation */}
          <h4 className="mb-3">Détails de la Réparation</h4>
          <Row>
            <Col md={6}>
              <Form.Group controlId="dateDepot" className="mb-3">
                <Form.Label>Date de Dépôt</Form.Label>
                <DatePicker
                  selected={
                    demandeData.dateDepotAppareil instanceof Date
                      ? demandeData.dateDepotAppareil
                      : new Date()
                  }
                  onChange={(date) => handleDateChange(date, "dateDepotAppareil")}
                  className="form-control"
                  required
                />
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group controlId="datePrevueRep" className="mb-3">
                <Form.Label>Date Prévue de Retour</Form.Label>
                <DatePicker
                  selected={
                    demandeData.datePrevueRep instanceof Date
                      ? demandeData.datePrevueRep
                      : new Date()
                  }
                  onChange={(date) => handleDateChange(date, "datePrevueRep")}
                  className="form-control"
                  required
                />
              </Form.Group>
            </Col>
          </Row>
          <Form.Group controlId="symptomesPanne" className="mb-3">
            <Form.Label>Symptômes de Panne</Form.Label>
            <Form.Control
              as="textarea"
              name="symptomesPanne"
              onChange={handleChange}
              required
              value={demandeData.symptomesPanne}
              placeholder="Décrivez les symptômes de la panne"
            />
          </Form.Group>
          <Button type="submit" variant="primary" className="w-100">
            🔧 Soumettre la Demande
          </Button>
        </Form>
      </Card>
    </Container>
  );
}

export default DemandeReparation;
