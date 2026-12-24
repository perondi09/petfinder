import { useEffect, useRef } from 'react';
import { formatAge, sizeLabels, speciesLabels, statusLabels } from './labels';
import type { Pet } from './types';

interface Props {
  pet: Pet;
  onClose: () => void;
}

export default function PetModal({ pet, onClose }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    dialog.current?.showModal();
  }, []);

  return (
    <dialog className="modal" ref={dialog} onClose={onClose}>
      {pet.photoUrl && <img src={pet.photoUrl} alt={pet.name} />}

      <h2>{pet.name}</h2>
      <span className={`badge ${pet.status}`}>{statusLabels[pet.status]}</span>

      <p>
        {speciesLabels[pet.species]} · {formatAge(pet.ageMonths)} · Porte {sizeLabels[pet.size].toLowerCase()}
      </p>
      <p>{pet.description}</p>
      <p>Abrigo: {pet.shelter.name}</p>

      <button className="link" onClick={onClose}>
        Fechar
      </button>
    </dialog>
  );
}
