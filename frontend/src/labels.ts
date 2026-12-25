export const speciesLabels = { DOG: 'Cão', CAT: 'Gato', OTHER: 'Outro' };

export const sizeLabels = { SMALL: 'Pequeno', MEDIUM: 'Médio', LARGE: 'Grande' };

export const statusLabels = {
  AVAILABLE: 'Disponível',
  IN_PROCESS: 'Em Processo',
  ADOPTED: 'Adotado',
};

export const adoptionStatusLabels = {
  PENDING: 'Pendente',
  APPROVED: 'Aprovado',
  REJECTED: 'Recusado',
};

export function formatAge(months: number) {
  if (months < 12) return months === 1 ? '1 mês' : `${months} meses`;

  const years = Math.floor(months / 12);
  return years === 1 ? '1 ano' : `${years} anos`;
}
