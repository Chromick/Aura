#!/bin/sh
set -e

max_attempts=30
attempt=0

echo "Configurando banco de dados PostgreSQL..."
until npx prisma db push; do
  attempt=$((attempt + 1))
  if [ "$attempt" -ge "$max_attempts" ]; then
    echo "Falha ao conectar ao PostgreSQL apos ${max_attempts} tentativas."
    exit 1
  fi
  echo "PostgreSQL indisponivel, tentando novamente (${attempt}/${max_attempts})..."
  sleep 2
done

echo "Executando seed..."
node seed.js

echo "Iniciando API Aura..."
exec npm run dev
