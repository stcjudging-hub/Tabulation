import { useEffect, useState } from 'react';
import apiClient from '../../../services/api';

// The signed-in institution's display name (from its own system config).
export function useInstitutionName() {
  const [name, setName] = useState('');
  useEffect(() => {
    let alive = true;
    apiClient.get('/system-config')
      .then((d) => { if (alive && d) setName(d.school_name || d.portal_name || ''); })
      .catch(() => {});
    return () => { alive = false; };
  }, []);
  return name;
}
