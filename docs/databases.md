# Panduan Database

Starter ini menyiapkan tiga tipe koneksi utama: SQL dengan Prisma, MongoDB dengan Mongoose, dan Redis.

## SQL dengan Prisma

Default provider di `prisma/schema.prisma` adalah PostgreSQL.

```prisma
datasource db {
  provider = "postgresql"
}
```

Di Prisma 7, URL database tidak ditulis lagi di `schema.prisma`. URL untuk Prisma CLI ada di `prisma.config.ts`.

```ts
import 'dotenv/config';
import { defineConfig } from 'prisma/config';

export default defineConfig({
  schema: 'prisma/schema.prisma',
  datasource: {
    url: process.env.DATABASE_URL ?? 'postgresql://postgres:postgres@localhost:5432/node_starter?schema=public'
  }
});
```

Aplikasi memakai driver adapter di `src/database/prisma.ts`.

```ts
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../generated/prisma/client.js';

const adapter = new PrismaPg({
  connectionString: env.DATABASE_URL
});

export const prisma = new PrismaClient({ adapter });
```

Contoh `DATABASE_URL`:

```text
PostgreSQL: postgresql://postgres:postgres@localhost:5432/node_starter?schema=public
MySQL:      mysql://root:password@localhost:3307/node_starter
SQLite:     file:./dev.db
```

Untuk mengganti ke MySQL, ubah provider menjadi:

```prisma
provider = "mysql"
```

Lalu install adapter MySQL/MariaDB dan ubah `src/database/prisma.ts` agar memakai adapter tersebut.

```bash
npm install @prisma/adapter-mariadb mariadb
```

Untuk SQLite:

```prisma
provider = "sqlite"
```

Lalu install adapter SQLite dan ubah `src/database/prisma.ts`.

```bash
npm install @prisma/adapter-better-sqlite3 better-sqlite3
```

Setelah mengubah provider atau schema, jalankan:

```bash
npm run prisma:generate
npm run prisma:migrate
```

Catatan: fitur query tertentu bisa berbeda antar database. Jika pindah provider, jalankan `npm run build` dan sesuaikan query Prisma yang ditandai TypeScript.

## MongoDB dengan Mongoose

MongoDB dinonaktifkan secara default agar development ringan.

Aktifkan di `.env`:

```text
MONGODB_ENABLED=true
MONGODB_URI=mongodb://localhost:27017/node_starter
```

Contoh model ada di:

```text
src/models/audit-log.model.ts
```

Contoh pemakaian:

```ts
import { AuditLogModel } from '../../models/audit-log.model.js';

await AuditLogModel.create({
  action: 'USER_CREATED',
  actorId: req.user?.id,
  entity: 'User',
  entityId: user.id,
  metadata: { email: user.email }
});
```

## Redis

Redis dinonaktifkan secara default.

Aktifkan di `.env`:

```text
REDIS_ENABLED=true
REDIS_URL=redis://localhost:6379
```

Contoh pemakaian cache:

```ts
import { redisClient } from '../../database/redis.js';

await redisClient.set('key', JSON.stringify(data), {
  EX: 60
});

const cached = await redisClient.get('key');
```

## Docker Services

Jalankan semua service database:

```bash
npm run docker:up
```

Stop service:

```bash
npm run docker:down
```

Port default:

```text
PostgreSQL: 5432
MySQL:      3307 di host, 3306 di dalam container
MongoDB:    27017
Redis:      6379
```

Jika port host bentrok dengan service lokal, ubah nilai berikut di `.env`:

```text
POSTGRES_HOST_PORT=5432
MYSQL_HOST_PORT=3307
MONGODB_HOST_PORT=27017
REDIS_HOST_PORT=6379
```
