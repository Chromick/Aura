# Aura — Luxury Catalog Portal

Catálogo exclusivo para compra de carros, motos e moda de luxo, com frontend React + Tailwind e API Node.js, executado via Docker Compose.

## Requisitos

- Docker
- Docker Compose

## Como subir a aplicação

Na raiz do projeto:

```bash
docker compose up --build
```

O backend configura o banco e popula o catálogo com produtos de demonstração automaticamente.

As imagens dos produtos ficam em `frontend/public/catalog/` (servidas localmente, sem depender de internet).
Para regenerar as imagens: `npm run download:catalog`

### URLs

| Serviço   | URL                              |
|-----------|----------------------------------|
| Frontend  | http://localhost:8080            |
| API       | http://localhost:3000            |
| Swagger   | http://localhost:3000/api-docs   |

### Credenciais padrão

- **E-mail:** `admin@aura.com`
- **Senha:** `admin123`

## Experiência do usuário

1. Faça login no portal AURA
2. Explore **Carros**, **Motos** ou **Moda**
3. Clique em **Comprar** para adicionar ao carrinho
4. Acesse o **Carrinho** e clique em **Finalizar compra**

O catálogo é voltado para **compra**, não para cadastro de produtos pelo cliente.

## Arquitetura

- **Backend:** Express + JWT + Prisma (PostgreSQL) + Mongoose (MongoDB)
- **Frontend:** React + Vite + Tailwind, servido por Nginx na porta 8080
- **PostgreSQL:** usuários e autenticação
- **MongoDB:** produtos do catálogo (carros, motos, coleções de moda)

## Variáveis de ambiente

- `.env.example` — backend
- `frontend/.env.example` — `VITE_API_URL` (padrão: `http://localhost:3000`)

## Parar os containers

```bash
docker compose down
```

Para repopular o catálogo do zero (incluindo moda com preços):

```bash
docker compose down -v
docker compose up --build
```
