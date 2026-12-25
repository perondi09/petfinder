import { useState, type SubmitEvent } from 'react';
import { api } from './api';
import { sizeLabels, speciesLabels } from './labels';
import type { Pet } from './types';

interface Props {
  pet: Pet | null;
  onClose: () => void;
}

export default function PetForm({ pet, onClose }: Props) {
  const [error, setError] = useState('');

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    setError('');

    const data = Object.fromEntries(new FormData(event.currentTarget));

    try {
      if (pet) {
        await api(`/pets/${pet.id}`, 'PUT', data);
      } else {
        await api('/pets', 'POST', data);
      }

      onClose();
    } catch (err) {
      setError((err as Error).message);
    }
  }

  return (
    <form className="form" onSubmit={handleSubmit}>
      <h2>{pet ? 'Editar pet' : 'Cadastrar pet'}</h2>

      <label>
        Nome
        <input name="name" defaultValue={pet?.name} minLength={2} maxLength={60} required />
      </label>

      <label>
        Espécie
        <select name="species" defaultValue={pet?.species}>
          {Object.entries(speciesLabels).map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
      </label>

      <label>
        Porte
        <select name="size" defaultValue={pet?.size}>
          {Object.entries(sizeLabels).map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
      </label>

      <label>
        Idade em meses
        <input name="ageMonths" type="number" defaultValue={pet?.ageMonths} min={0} max={400} required />
      </label>

      <label>
        Descrição
        <textarea
          name="description"
          rows={4}
          defaultValue={pet?.description}
          minLength={10}
          maxLength={2000}
          required
        />
      </label>

      <label>
        Link da foto (opcional)
        <input name="photoUrl" type="url" defaultValue={pet?.photoUrl ?? ''} />
      </label>

      {error && <p className="error">{error}</p>}

      <button>Salvar</button>

      <button type="button" className="link" onClick={onClose}>
        Cancelar
      </button>
    </form>
  );
}
