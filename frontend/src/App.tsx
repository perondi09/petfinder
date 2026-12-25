import { useEffect, useState } from 'react';
import { api } from './api';
import AuthPage from './AuthPage';
import GalleryPage from './GalleryPage';
import MyAdoptionsPage from './MyAdoptionsPage';
import ShelterPage from './ShelterPage';
import type { User } from './types';

type Page = 'gallery' | 'auth' | 'adoptions' | 'shelter';

export default function App() {
  const [page, setPage] = useState<Page>('gallery');
  const [user, setUser] = useState<User | null>(null);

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

          {user?.role === 'ADOPTER' && (
            <button className="link" onClick={() => setPage('adoptions')}>
              Meus pedidos
            </button>
          )}

          {user?.role === 'SHELTER' && (
            <button className="link" onClick={() => setPage('shelter')}>
              Painel do abrigo
            </button>
          )}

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
        {page === 'gallery' && <GalleryPage user={user} />}
        {page === 'adoptions' && <MyAdoptionsPage />}
        {page === 'shelter' && user && <ShelterPage user={user} />}
      </main>
    </>
  );
}
