// ExemplairePdf.js
import React from 'react';
import { Page, Text, View, Document, StyleSheet } from '@react-pdf/renderer';

// Create styles
const styles = StyleSheet.create({
  page: {
    padding: 20,
    fontSize: 12,
    color: '#000',
  },
  section: {
    marginBottom: 10,
    padding: 15,
    border: '1px solid #000',
    borderRadius: 5,
    backgroundColor: '#f9f9f9',
  },
  title: {
    fontSize: 16,
    marginBottom: 8,
    fontWeight: 'bold',
  },
  subtitle: {
    fontSize: 14,
    marginBottom: 4,
    fontWeight: 'bold',
    color: '#333',
  },
  label: {
    fontWeight: 'bold',
    marginBottom: 2,
  },
  value: {
    marginBottom: 8,
  },
});

// Create Document Component
const ExemplairePdf = ({ demande }) => (
  <Document>
    <Page size="A4" style={styles.page}>
      <View style={styles.section}>
        <Text style={styles.title}>Informations du Client</Text>
        <Text style={styles.label}>Nom:</Text>
        <Text style={styles.value}>{demande.client.nom}</Text>
        <Text style={styles.label}>Adresse:</Text>
        <Text style={styles.value}>{demande.client.adresse}</Text>
        <Text style={styles.label}>Numéro de Téléphone:</Text>
        <Text style={styles.value}>{demande.client.numTel}</Text>
      </View>
      <View style={styles.section}>
        <Text style={styles.title}>Informations de l'Appareil</Text>
        <Text style={styles.label}>Numéro de Série:</Text>
        <Text style={styles.value}>{demande.appareil.numSerie}</Text>
        <Text style={styles.label}>Marque:</Text>
        <Text style={styles.value}>{demande.appareil.marque}</Text>
        <Text style={styles.label}>Modèle:</Text>
        <Text style={styles.value}>{demande.appareil.modele}</Text>
      </View>
      <View style={styles.section}>
        <Text style={styles.title}>Détails de la Réparation</Text>
        <Text style={styles.label}>Date de Dépôt:</Text>
        <Text style={styles.value}>{new Date(demande.dateDepotAppareil).toLocaleDateString()}</Text>
        <Text style={styles.label}>Date Prévue de Retour:</Text>
        <Text style={styles.value}>{new Date(demande.datePrevueRep).toLocaleDateString()}</Text>
        <Text style={styles.label}>Symptômes de Panne:</Text>
        <Text style={styles.value}>{demande.symptomesPanne}</Text>
      </View>
    </Page>
  </Document>
);

export default ExemplairePdf;
