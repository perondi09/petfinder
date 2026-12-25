import { useEffect, useState } from 'react';
import { api } from './api';
import { adoptionStatusLabels, statusLabels } from './labels';
import PetForm from './PetForm';
import type { Adoption, Pet, User } from './types';

interface Props {
  user: User;
}

export default function ShelterPage({ user }: Props) {
  const [pets, setPets] = useState<Pet[]>([]);
  const [adoptions, setAdoptions] = useState<Adoption[]>([]);
  const [editingPet, setEditingPet] = useState<Pet | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [reload, setReload] = useState(0);
  const [error, setError] = useState('');

  useEffect(() => {
    Promise.all([api<Pet[]>('/pets'), api<Adoption[]>('/adoptions')])
      .then(([allPets, received]) => {
        setPets(allPets.filter((pet) => pet.shelter.id === user.id));
        setAdoptions(received);
      })
      .catch((err: Error) => setError(err.message));
  }, [user.id, reload]);

  async function send(path: string, method: string, body?: object) {
    setError('');

    try {
      await api(path, method, body);
      setReload((current) => current + 1);
    } catch (err) {
      setError((err as Error).message);
    }
  }

  function openForm(pet: Pet | null) {
    setEditingPet(pet);
    setShowForm(true);
  }

  function closeForm() {
    setShowForm(false);
    setReload((current) => current + 1);
  }

  function handleRemove(pet: Pet) {
    if (confirm(`Remover ${pet.name}? Os pedidos deste pet também serão apagados.`)) {
      send(`/pets/${pet.id}`, 'DELETE');
    }
  }

  if (showForm) return <PetForm pet={editingPet} onClose={closeForm} />;

  return (
    <>
      <div className="actions">
        <h2>Meus pets</h2>
        <button onClick={() => openForm(null)}>Cadastrar pet</button>
      </div>

      {error && <p className="error">{error}</p>}
      {pets.length === 0 && <p>Nenhum pet cadastrado.</p>}

      {pets.map((pet) => (
        <div key={pet.id} className="item">
          <strong>{pet.name}</strong>
          <div className="actions">
            <select
              aria-label={`Status de ${pet.name}`}
              value={pet.status}
              onChange={(event) => send(`/pets/${pet.id}/status`, 'PATCH', { status: event.target.value })}
            >
              {Object.entries(statusLabels).map(([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>
            <button className="link" onClick={() => openForm(pet)}>
              Editar
            </button>
            <button className="link" onClick={() => handleRemove(pet)}>
              Remover
            </button>
          </div>
        </div>
      ))}

      <h2>Pedidos recebidos</h2>

      {adoptions.length === 0 && <p>Nenhum pedido recebido.</p>}

      {adoptions.map((adoption) => (
        <div key={adoption.id} className="item">
          <strong>
            {adoption.adopter.name} quer adotar {adoption.pet.name}
          </strong>
          <span className={`badge ${adoption.status}`}>{adoptionStatusLabels[adoption.status]}</span>
          <p>
            {adoption.adopter.email} · {adoption.phone}
          </p>
          <p>{adoption.motivation}</p>

          {adoption.status === 'PENDING' && (
            <div className="actions">
              <button onClick={() => send(`/adoptions/${adoption.id}/status`, 'PATCH', { status: 'APPROVED' })}>
                Aprovar
              </button>
              <button
                className="link"
                onClick={() => send(`/adoptions/${adoption.id}/status`, 'PATCH', { status: 'REJECTED' })}
              >
                Recusar
              </button>
            </div>
          )}
        </div>
      ))}
    </>
  );
}
