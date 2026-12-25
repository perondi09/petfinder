# Pet Finder

Plataforma de adoção de pets. Abrigos cadastram seus animais e respondem aos pedidos; adotantes filtram a vitrine e solicitam a adoção.

**Site:** https://petfinder-rosy.vercel.app

## Tecnologias

- **Backend:** Node.js, Express, TypeScript, Prisma, PostgreSQL e JWT
- **Frontend:** React, TypeScript e Vite

## Como rodar

É preciso ter Node.js e Docker instalados.

### Backend

1. Entre em `backend` e copie `.env.example` para `.env`.
2. Ajuste a `DATABASE_URL` com o usuário, a senha e o banco definidos no mesmo arquivo, e use um `JWT_SECRET` com pelo menos 32 caracteres.
3. Rode:

```bash
npm install
docker compose up -d
npm run db:migrate
npm run db:generate
npm run dev
```

A API fica em `http://localhost:3000`.

### Frontend

Em outro terminal, na pasta `frontend`:

```bash
npm install
npm run dev
```

O site fica em `http://localhost:5173`.

## Rotas da API

| Método | Rota | Acesso |
| --- | --- | --- |
| POST | `/auth/register` | Público |
| POST | `/auth/login` | Público |
| GET | `/auth/me` | Autenticado |
| GET | `/pets` | Público |
| GET | `/pets/:id` | Público |
| POST | `/pets` | Abrigo |
| PUT | `/pets/:id` | Abrigo dono do pet |
| PATCH | `/pets/:id/status` | Abrigo dono do pet |
| DELETE | `/pets/:id` | Abrigo dono do pet |
| POST | `/adoptions` | Adotante |
| GET | `/adoptions` | Autenticado |
| PATCH | `/adoptions/:id/status` | Abrigo dono do pet |

Filtros de `GET /pets`: `species`, `size`, `minAge` e `maxAge` (idade em meses).
