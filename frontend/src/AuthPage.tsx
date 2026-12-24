import { useState, type SubmitEvent } from 'react';
import { api } from './api';
import type { User } from './types';

interface Props {
  onLogin: (user: User) => void;
}

export default function AuthPage({ onLogin }: Props) {
  const [isRegister, setIsRegister] = useState(false);
  const [error, setError] = useState('');

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    setError('');

    const { name, email, password, role } = Object.fromEntries(new FormData(event.currentTarget));

    try {
      if (isRegister) {
        await api('/auth/register', 'POST', { name, email, password, role });
      }

      const session = await api<{ token: string; user: User }>('/auth/login', 'POST', {
        email,
        password,
      });

      localStorage.setItem('token', session.token);
      onLogin(session.user);
    } catch (err) {
      setError((err as Error).message);
    }
  }

  function toggleMode() {
    setIsRegister(!isRegister);
    setError('');
  }

  return (
    <form className="form" onSubmit={handleSubmit}>
      <h2>{isRegister ? 'Criar conta' : 'Entrar'}</h2>

      {isRegister && (
        <>
          <label>
            Nome
            <input name="name" minLength={2} maxLength={100} required />
          </label>

          <label>
            Quero
            <select name="role">
              <option value="ADOPTER">Adotar um pet</option>
              <option value="SHELTER">Cadastrar pets do meu abrigo</option>
            </select>
          </label>
        </>
      )}

      <label>
        E-mail
        <input name="email" type="email" required />
      </label>

      <label>
        Senha
        <input name="password" type="password" minLength={8} maxLength={72} required />
      </label>

      {error && <p className="error">{error}</p>}

      <button>{isRegister ? 'Criar conta' : 'Entrar'}</button>

      <button type="button" className="link" onClick={toggleMode}>
        {isRegister ? 'Já tenho conta' : 'Quero criar uma conta'}
      </button>
    </form>
  );
}
