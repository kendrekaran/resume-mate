'use client';

import React from 'react';
import PDFPreview from '../components/PdfPreview';
import { UserDetails } from '../types/users';

export default function PreviewPage() {
  const [userDetails, setUserDetails] = React.useState<UserDetails>({
    name: '',
    email: '',
    phone: '',
    position: '',
    description: '',
  });

  React.useEffect(() => {
    const stored = sessionStorage.getItem('userDetails');
    if (stored) {
      try {
        setUserDetails(JSON.parse(stored));
      } catch (error) {
        console.error('Error parsing stored user details:', error);
      }
    }
  }, []);

  return <PDFPreview userDetails={userDetails} />;
}
