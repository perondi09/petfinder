import { useState, type SubmitEvent } from 'react';
import { api } from './api';

interface Props {
  petId: number;
}

export default function AdoptionForm({ petId }: Props) {
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    setError('');

    const { phone, motivation } = Object.fromEntries(new FormData(event.currentTarget));

    try {
      await api('/adoptions', 'POST', { petId, phone, motivation });
      setSent(true);
    } catch (err) {
      setError((err as Error).message);
    }
  }

  if (sent) return <p>Solicitação enviada! Acompanhe em Meus pedidos.</p>;

  return (
    <form className="form" onSubmit={handleSubmit}>
      <label>
        Telefone com DDD
        <input name="phone" type="tel" minLength={10} maxLength={20} required />
      </label>

      <label>
        Por que você quer adotar?
        <textarea name="motivation" rows={4} minLength={20} maxLength={1000} required />
      </label>

      {error && <p className="error">{error}</p>}

      <button>Solicitar adoção</button>
    </form>
  );
}
