import { useEffect, useState } from 'react';
import { api } from './api';
import AuthPage from './AuthPage';
import type { Pet, User } from './types';

type Page = 'gallery' | 'auth';

export default function App() {
  const [page, setPage] = useState<Page>('gallery');
  const [user, setUser] = useState<User | null>(null);
  const [pets, setPets] = useState<Pet[]>([]);
  const [error, setError] = useState('');

  useEffect(() => {
    api<Pet[]>('/pets')
      .then(setPets)
      .catch((err: Error) => setError(err.message));
  }, []);

  useEffect(() => {
    if (localStorage.getItem('token')) {
      api<User>('/auth/me')
        .then(setUser)
        .catch(() => localStorage.removeItem('token'));
    }
  }, []);

  function handleLogin(loggedUser: User) {
    setUser(loggedUser);
    setPage('gallery');
  }

  function handleLogout() {
    localStorage.removeItem('token');
    setUser(null);
    setPage('gallery');
  }

  return (
    <>
      <header className="header">
        <h1>Pet Finder</h1>

        <nav>
          <button className="link" onClick={() => setPage('gallery')}>
            Pets
          </button>

          {user ? (
            <>
              <span>Olá, {user.name}</span>
              <button className="link" onClick={handleLogout}>
                Sair
              </button>
            </>
          ) : (
            <button onClick={() => setPage('auth')}>Entrar</button>
          )}
        </nav>
      </header>

      <main className="container">
        {page === 'auth' && <AuthPage onLogin={handleLogin} />}

        {page === 'gallery' && (
          <>
            <h2>Encontre seu novo amigo</h2>

            {error && <p className="error">{error}</p>}

            <ul>
              {pets.map((pet) => (
                <li key={pet.id}>{pet.name}</li>
              ))}
            </ul>
          </>
        )}
      </main>
    </>
  );
}
