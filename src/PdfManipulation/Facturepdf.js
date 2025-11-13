// Facturepdf.js
import React from 'react';
import { Text, View, Document, Page, StyleSheet } from '@react-pdf/renderer';

// Create styles for the PDF
const styles = StyleSheet.create({
  page: {
    padding: 30,
    backgroundColor: '#fff',
    fontSize: 12,
  },
  header: {
    marginBottom: 20,
    borderBottom: '2px solid #000',
    paddingBottom: 10,
  },
  section: {
    marginBottom: 15,
    padding: 10,
    fontSize: 12,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  details: {
    fontSize: 12,
    marginTop: 10,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 5,
  },
  column: {
    width: '48%',
  },
  boldText: {
    fontWeight: 'bold',
    marginBottom: 5,
  }
});

function Facturepdf({ factureData }) {
  // Access nested properties with default values
  const demandeReparation = factureData?.reparation?.demandeReparation || {};
  const client = demandeReparation.client || {};
  const appareil = demandeReparation.appareil || {};
  const piece = factureData?.reparation?.pieceRechange || {};

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <View style={styles.header}>
          <Text style={styles.title}>Facture N°{factureData?.id}</Text>
          <Text>Entreprise : Reperation et ventes info</Text>
          <Text>Adresse : 123 Rue Principale, Tunis, Tunisie</Text>
          <Text>Tel : +216 99630688</Text>
          <Text>Email : info@rep.com</Text>
          <Text>Date : {factureData ? new Date(factureData.date).toLocaleDateString() : 'N/A'}</Text>
        </View>
        
        <View style={styles.section}>
          <Text style={styles.boldText}>Description : {factureData?.reparation?.description || 'N/A'}</Text>
          <Text style={styles.boldText}>Tarif HMO : {factureData?.reparation?.tarifHMO ? factureData.reparation.tarifHMO + ' TND' : 'N/A'}</Text>
          <Text style={styles.boldText}>Temps MO : {factureData?.reparation?.tempsMO ? factureData.reparation.tempsMO + ' heures' : 'N/A'}</Text>
          <Text style={styles.boldText}>Symptômes Panne : {demandeReparation.symptomesPanne || 'N/A'}</Text>
        </View>
        
        <View style={styles.section}>
          <Text style={styles.boldText}>Client :</Text>
          <Text>Nom : {client.nom || 'N/A'}</Text>
          <Text>Adresse : {client.adresse || 'N/A'}</Text>
          <Text>Numéro Téléphone : {client.numTel || 'N/A'}</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.boldText}>Informations Appareil :</Text>
          <Text>Marque : {appareil.marque || 'N/A'}</Text>
          <Text>Modèle : {appareil.modele || 'N/A'}</Text>
          <Text>Numéro de Série : {appareil.numSerie || 'N/A'}</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.boldText}>Informations Piece Utilisée :</Text>
          <Text>Piece de rechange : {piece.nom || 'N/A'}</Text>
          <Text>Prix du piece : {piece.prixAchat ? piece.prixAchat + ' TND' : 'N/A'}</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.boldText}>Résumé</Text>
          <View style={styles.row}>
            <Text>Total : {factureData ? factureData.montantTotal + ' TND' : 'N/A'}</Text>
          </View>
        </View>
      </Page>
    </Document>
  );
}

export default Facturepdf;
