import React from 'react';
import { Document, Page, Text, View, StyleSheet, Font } from '@react-pdf/renderer';
import { UserDetails } from '../types/users';

const styles = StyleSheet.create({
  page: {
    flexDirection: 'column',
    backgroundColor: '#ffffff',
    fontFamily: 'Helvetica',
    padding: 40,
  },
  header: {
    backgroundColor: '#4338ca',
    paddingVertical: 15,
    paddingHorizontal: 40,
    marginBottom: 30,
    color: 'white',
    textAlign: 'center',
    marginLeft: -40,
    marginRight: -40,
    marginTop: -40,
  },
  name: {
    fontSize: 24,
    fontFamily: 'Helvetica-Bold',
  },
  position: {
    fontSize: 14,
    fontFamily: 'Helvetica',
    opacity: 0.9,
    marginTop: 4,
  },
  section: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 14,
    fontFamily: 'Helvetica-Bold',
    color: '#334155',
    marginBottom: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#e2e8f0',
    paddingBottom: 4,
  },
  detailItem: {
    flexDirection: 'row',
    marginBottom: 8,
  },
  label: {
    fontSize: 11,
    fontFamily: 'Helvetica-Bold',
    color: '#475569',
    width: 100,
  },
  text: {
    fontSize: 11,
    color: '#1e293b',
    lineHeight: 1.5,
    flex: 1,
  },
  descriptionText: {
    fontSize: 11,
    color: '#334155',
    lineHeight: 1.6,
  },
  footer: {
    position: 'absolute',
    bottom: 25,
    left: 40,
    right: 40,
    textAlign: 'center',
    fontSize: 9,
    color: '#94a3b8',
  },
});

interface PDFDocumentProps {
  userDetails: UserDetails;
}

const PDFDocument: React.FC<PDFDocumentProps> = ({ userDetails }) => (
  <Document title={`${userDetails.name}'s Profile`}>
    <Page size="A4" style={styles.page}>
      <View style={styles.header}>
        <Text style={styles.name}>{userDetails.name}</Text>
        {userDetails.position && <Text style={styles.position}>{userDetails.position}</Text>}
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Contact Information</Text>
        <View style={styles.detailItem}>
          <Text style={styles.label}>Email:</Text>
          <Text style={styles.text}>{userDetails.email}</Text>
        </View>
        <View style={styles.detailItem}>
          <Text style={styles.label}>Phone:</Text>
          <Text style={styles.text}>{userDetails.phone}</Text>
        </View>
      </View>

      {userDetails.description && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>About</Text>
          <Text style={styles.descriptionText}>{userDetails.description}</Text>
        </View>
      )}

      <Text style={styles.footer} fixed>
        Generated on: {new Date().toLocaleDateString()}
      </Text>
    </Page>
  </Document>
);

export default PDFDocument;
