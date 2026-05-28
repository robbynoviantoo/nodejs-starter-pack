# Node.js Backend Starter Pack

Starter pack backend siap pakai untuk membuat REST API dengan Node.js, Express, TypeScript, Prisma, MongoDB, Redis, JWT auth, validasi, Swagger docs, testing, linting, dan Docker Compose.

## Fitur

- Express 5 + TypeScript strict mode
- Struktur module rapi: route, controller, service, validation, model
- SQL ready via Prisma 7: PostgreSQL default dengan driver adapter, bisa diganti MySQL atau SQLite
- NoSQL ready via Mongoose: MongoDB opsional
- Redis ready untuk cache, queue, session, atau rate limit lanjutan
- Auth JWT: register, login, me
- CRUD user dengan soft delete, pagination, search
- Zod validation
- Centralized error handling
- Pino logging
- Helmet, CORS, compression, rate limit
- Swagger UI di `/api/v1/docs`
- Vitest + Supertest
- Docker Compose untuk PostgreSQL, MySQL, MongoDB, Redis

## Mulai Cepat

```bash
cp .env.example .env
npm install
npm run docker:up
npm run prisma:generate
npm run prisma:migrate
npm run db:seed
npm run dev
```

Server berjalan di `http://localhost:3000`.

Dokumentasi API tersedia di `http://localhost:3000/api/v1/docs`.

Default admin setelah seed:

```text
email: admin@example.com
password: password123
```

## Script Penting

```bash
npm run dev              # development server
npm run build            # compile TypeScript ke dist
npm run start            # run dist/server.js
npm run test             # test sekali jalan
npm run lint             # lint code
npm run format           # format code
npm run prisma:migrate   # buat dan jalankan migration
npm run prisma:studio    # buka Prisma Studio
npm run docker:up        # start database services
npm run docker:down      # stop database services
```

## Struktur Folder

```text
src/
  app.ts                  # konfigurasi Express
  server.ts               # bootstrap server dan shutdown
  routes.ts               # root router API
  config/                 # env, logger, swagger
  database/               # Prisma, MongoDB, Redis connection
  models/                 # model NoSQL atau model reusable lain
  modules/
    auth/                 # contoh auth API
    health/               # health check
    users/                # contoh CRUD module
  shared/
    errors/               # AppError dan error middleware
    middlewares/          # auth, validate, not found, async handler
    types/                # Express type augmentation
    utils/                # response, jwt, password, pagination
prisma/
  config ada di ../prisma.config.ts
  schema.prisma           # SQL schema via Prisma
  seed.ts                 # seed admin
docs/
  create-api.md           # panduan membuat API/module baru
  databases.md            # panduan SQL, MongoDB, Redis
tests/
  health.test.ts          # contoh test API
```

## Endpoint Contoh

```text
GET    /api/v1/health
POST   /api/v1/auth/register
POST   /api/v1/auth/login
GET    /api/v1/auth/me
GET    /api/v1/users
POST   /api/v1/users
GET    /api/v1/users/:id
PATCH  /api/v1/users/:id
DELETE /api/v1/users/:id
```

Endpoint protected membutuhkan header:

```text
Authorization: Bearer <accessToken>
```

## Environment

Copy `.env.example` menjadi `.env`, lalu ubah nilainya sesuai kebutuhan.

Bagian penting:

- `DATABASE_URL`: koneksi SQL untuk Prisma
- `MONGODB_ENABLED=true`: aktifkan koneksi MongoDB
- `REDIS_ENABLED=true`: aktifkan koneksi Redis
- `JWT_ACCESS_SECRET` dan `JWT_REFRESH_SECRET`: wajib diganti untuk production
- `CORS_ORIGIN`: pisahkan banyak origin dengan koma

## Membuat API Baru

Ikuti pola di `src/modules/users`.

Minimal file yang biasanya dibuat:

```text
src/modules/products/product.routes.ts
src/modules/products/product.controller.ts
src/modules/products/product.service.ts
src/modules/products/product.validation.ts
```

Lalu daftarkan route di `src/routes.ts`.

Panduan detail ada di `docs/create-api.md`.

## Database

Default starter memakai PostgreSQL melalui Prisma 7 dan `@prisma/adapter-pg`. MySQL dan MongoDB sudah disiapkan di `docker-compose.yml`.

Panduan koneksi dan cara mengganti provider ada di `docs/databases.md`.

MySQL Docker diekspos ke host lewat port `3307` karena banyak mesin development sudah memakai `3306` untuk MySQL lokal, Laragon, XAMPP, atau service bawaan lain. Ubah `MYSQL_HOST_PORT` di `.env` jika perlu.

## Production Checklist

- Ganti semua secret di `.env`
- Set `NODE_ENV=production`
- Jalankan `npm run build`
- Jalankan migration di environment production
- Batasi `CORS_ORIGIN`
- Aktifkan HTTPS di reverse proxy
- Gunakan managed database atau volume persistent
- Pastikan log dikirim ke collector pilihan Anda
