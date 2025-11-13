import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Navbar from './layout/Navbar';
import ListeClients from './Pages/Listedesclients';
import AddClient from './Clients/AddClient';
import EditClient from './Clients/EditClient';
import AddAppareil from './Appareils/AddAppareil';
import EditAppareil from './Appareils/EditAppareil';
import ListeAppareils from './Pages/Listedesappareils';
import DemandeReparation from './Pages/DemandeReparation';
import ListeDemande from './Pages/ListeDemande';
import FicheReparation from './Pages/FicheReparation';
import ListeFicheReparation from './Pages/ListeFicheReparation';
import Facture from './Pages/Facture';
import Dashboard from './Pages/Dashboard';
import ListeFactures from './Pages/ListeFactures';
import Factureparid from './Pages/Factureparid';
import FicheReparationid from './Pages/FicheReparationid';
import Login from './Pages/Authentification/login';
import Logout from './Pages/Authentification/logout';
import Register from './Pages/Authentification/Register';
import ProtectedRoutes from "./ProtectedRoute";

function App() {
  return (
    <div className="App">
      <Router>
        <Navbar />
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route element={<ProtectedRoutes />}>
            <Route path="/dashboard" element={<Dashboard />} />
            {/* Add other protected routes here */}
          </Route>

          {/* Protected Routes */}
          <Route element={<ProtectedRoutes />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/Clients" element={<ListeClients />} />
            <Route path="/Addclient" element={<AddClient />} />
            <Route path="/EditClient/:id" element={<EditClient />} />
            <Route path="/appareils" element={<ListeAppareils />} />
            <Route path="/Addappareil" element={<AddAppareil />} />
            <Route path="/Editappareil/:id" element={<EditAppareil />} />
            <Route path="/Demandereparation" element={<DemandeReparation />} />
            <Route path="/Listedemande" element={<ListeDemande />} />
            <Route path="/fichedereparation" element={<FicheReparation />} />
            <Route path="/listefichedereparation" element={<ListeFicheReparation />} />
            <Route path="/facture" element={<Facture />} />
            <Route path="/listefactures" element={<ListeFactures />} />
            <Route path="/facture/:reparationId" element={<Factureparid />} />
            <Route path="/fichedereparation/:demandeReparationId" element={<FicheReparationid />} />
            
          </Route>
        </Routes>
      </Router>
    </div>
  );
}

export default App;