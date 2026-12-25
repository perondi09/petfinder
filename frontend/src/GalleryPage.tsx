import { useEffect, useState } from 'react';
import { api } from './api';
import { formatAge, sizeLabels, speciesLabels, statusLabels } from './labels';
import PetModal from './PetModal';
import type { Pet, User } from './types';

interface Props {
  user: User | null;
}

export default function GalleryPage({ user }: Props) {
  const [pets, setPets] = useState<Pet[]>([]);
  const [selectedPet, setSelectedPet] = useState<Pet | null>(null);
  const [species, setSpecies] = useState('');
  const [size, setSize] = useState('');
  const [age, setAge] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    const filters = new URLSearchParams(age);
    if (species) filters.set('species', species);
    if (size) filters.set('size', size);

    api<Pet[]>(`/pets?${filters}`)
      .then((result) => {
        setPets(result);
        setError('');
      })
      .catch((err: Error) => setError(err.message));
  }, [species, size, age]);

  return (
    <>
      <h2>Encontre seu novo amigo</h2>

      <div className="filters">
        <select aria-label="Espécie" value={species} onChange={(e) => setSpecies(e.target.value)}>
          <option value="">Todas as espécies</option>
          {Object.entries(speciesLabels).map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>

        <select aria-label="Porte" value={size} onChange={(e) => setSize(e.target.value)}>
          <option value="">Todos os portes</option>
          {Object.entries(sizeLabels).map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>

        <select aria-label="Idade" value={age} onChange={(e) => setAge(e.target.value)}>
          <option value="">Todas as idades</option>
          <option value="maxAge=11">Até 1 ano</option>
          <option value="minAge=12&maxAge=95">De 1 a 7 anos</option>
          <option value="minAge=96">8 anos ou mais</option>
        </select>
      </div>

      {error && <p className="error">{error}</p>}
      {!error && pets.length === 0 && <p>Nenhum pet encontrado.</p>}

      <div className="grid">
        {pets.map((pet) => (
          <button key={pet.id} className="card" onClick={() => setSelectedPet(pet)}>
            {pet.photoUrl ? <img src={pet.photoUrl} alt={pet.name} /> : <div className="no-photo">Sem foto</div>}
            <span className={`badge ${pet.status}`}>{statusLabels[pet.status]}</span>
            <strong>{pet.name}</strong>
            <span>
              {formatAge(pet.ageMonths)} · Porte {sizeLabels[pet.size].toLowerCase()}
            </span>
          </button>
        ))}
      </div>

      {selectedPet && <PetModal pet={selectedPet} user={user} onClose={() => setSelectedPet(null)} />}
    </>
  );
}
