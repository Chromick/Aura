# Aura — Luxury Catalog Portal

Aplicação full stack com API REST (Node.js) e frontend React + Tailwind CSS, orquestrada via Docker Compose.

## Requisitos

- Docker
- Docker Compose

## Como subir a aplicação

Na raiz do projeto:

```bash
docker compose up --build
```

Aguarde os containers iniciarem. O backend executa automaticamente `prisma db push` e o seed do usuário admin.

### URLs

| Serviço   | URL                              |
|-----------|----------------------------------|
| Frontend  | http://localhost:8080            |
| API       | http://localhost:3000            |
| Swagger   | http://localhost:3000/api-docs   |
| Health    | http://localhost:3000/health     |

### Credenciais padrão

- **E-mail:** `admin@aura.com`
- **Senha:** `admin123`
- **Perfil:** administrador

## Arquitetura

- **Backend (`app`):** Express + JWT + Prisma (PostgreSQL) + Mongoose (MongoDB)
- **Frontend (`frontend`):** React + Vite + Tailwind, servido por Nginx na porta 8080
- **PostgreSQL:** usuários e autenticação
- **MongoDB:** catálogo (carros, motos, marcas de roupa)

## Comunicação frontend → API

O browser acessa a API em `http://localhost:3000`. A URL é configurada pela variável `VITE_API_URL` no build do frontend.

Arquivos de exemplo:

- `.env.example` — variáveis do backend
- `frontend/.env.example` — variável `VITE_API_URL`

## Funcionalidades do frontend

- Login com JWT e rotas protegidas
- Dashboard com navegação entre módulos
- CRUD de carros, motos e marcas de roupa (escrita restrita a admin)
- CRUD de usuários (somente admin)
- Mensagens de sucesso/erro via toast
- Layout responsivo (mobile e desktop)

## Parar os containers

```bash
docker compose down
```

## Testes da API

```bash
npm test
```
