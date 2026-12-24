import { useEffect, useState } from 'react';
import { api } from './api';
import type { Pet } from './types';

export default function App() {
  const [pets, setPets] = useState<Pet[]>([]);
  const [error, setError] = useState('');

  useEffect(() => {
    api<Pet[]>('/pets')
      .then(setPets)
      .catch((err: Error) => setError(err.message));
  }, []);

  return (
    <>
      <header className="header">
        <h1>Pet Finder</h1>
      </header>

      <main className="container">
        <h2>Encontre seu novo amigo</h2>

        {error && <p className="error">{error}</p>}

        <ul>
          {pets.map((pet) => (
            <li key={pet.id}>{pet.name}</li>
          ))}
        </ul>
      </main>
    </>
  );
}
