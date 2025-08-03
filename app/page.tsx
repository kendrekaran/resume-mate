'use client';

import React from 'react';
import FormScreen from './components/FormScreen';
import { UserDetails } from './types/users';

export default function HomePage() {
  const [userDetails, setUserDetails] = React.useState<UserDetails>({
    name: '',
    email: '',
    phone: '',
    position: '',
    description: '',
  });

  const handleDataChange = React.useCallback((data: UserDetails) => {
    setUserDetails(current => {
      if (
        current.name === data.name &&
        current.email === data.email &&
        current.phone === data.phone &&
        current.position === data.position &&
        current.description === data.description
      ) {
        return current;
      }
      
      sessionStorage.setItem('userDetails', JSON.stringify(data));
      return data;
    });
  }, []);

  React.useEffect(() => {
    const stored = sessionStorage.getItem('userDetails');
    if (stored) {
      try {
        const parsedData = JSON.parse(stored);
        setUserDetails(parsedData);
      } catch (error) {
        console.error('Error parsing stored user details:', error);
      }
    }
  }, []);

  return <FormScreen initialData={userDetails} onDataChange={handleDataChange} />;
}
