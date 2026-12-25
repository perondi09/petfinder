import { useEffect, useState } from 'react';
import { api } from './api';
import { adoptionStatusLabels } from './labels';
import type { Adoption } from './types';

export default function MyAdoptionsPage() {
  const [adoptions, setAdoptions] = useState<Adoption[]>([]);
  const [error, setError] = useState('');

  useEffect(() => {
    api<Adoption[]>('/adoptions')
      .then(setAdoptions)
      .catch((err: Error) => setError(err.message));
  }, []);

  return (
    <>
      <h2>Meus pedidos</h2>

      {error && <p className="error">{error}</p>}
      {!error && adoptions.length === 0 && <p>Você ainda não fez nenhum pedido.</p>}

      {adoptions.map((adoption) => (
        <div key={adoption.id} className="item">
          <strong>{adoption.pet.name}</strong>
          <span className={`badge ${adoption.status}`}>{adoptionStatusLabels[adoption.status]}</span>
          <p>{adoption.motivation}</p>
        </div>
      ))}
    </>
  );
}
