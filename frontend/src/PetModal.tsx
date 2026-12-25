import { useEffect, useRef } from 'react';
import AdoptionForm from './AdoptionForm';
import { formatAge, sizeLabels, speciesLabels, statusLabels } from './labels';
import type { Pet, User } from './types';

interface Props {
  pet: Pet;
  user: User | null;
  onClose: () => void;
}

export default function PetModal({ pet, user, onClose }: Props) {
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

      {pet.status === 'AVAILABLE' && user?.role === 'ADOPTER' && <AdoptionForm petId={pet.id} />}
      {pet.status === 'AVAILABLE' && !user && <p>Entre como adotante para solicitar a adoção.</p>}

      <button className="link" onClick={onClose}>
        Fechar
      </button>
    </dialog>
  );
}
