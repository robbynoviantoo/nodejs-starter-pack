# Panduan Membuat API Baru

Dokumen ini memakai contoh module `products`. Polanya sama untuk resource lain seperti orders, categories, payments, files, dan sebagainya.

## 1. Buat Model SQL di Prisma

Tambahkan model di `prisma/schema.prisma`.

```prisma
model Product {
  id          String    @id @default(cuid())
  name        String
  sku         String    @unique
  price       Decimal
  stock       Int       @default(0)
  createdAt   DateTime  @default(now()) @map("created_at")
  updatedAt   DateTime  @updatedAt @map("updated_at")
  deletedAt   DateTime? @map("deleted_at")

  @@map("products")
}
```

Jalankan:

```bash
npm run prisma:migrate -- --name add_products
npm run prisma:generate
```

## 2. Buat Validation

```ts
// src/modules/products/product.validation.ts
import { z } from 'zod';

export const createProductSchema = z.object({
  body: z.object({
    name: z.string().min(2),
    sku: z.string().min(2),
    price: z.coerce.number().positive(),
    stock: z.coerce.number().int().min(0).optional()
  })
});
```

## 3. Buat Service

```ts
// src/modules/products/product.service.ts
import { prisma } from '../../database/prisma.js';

export const productService = {
  create(input: { name: string; sku: string; price: number; stock?: number }) {
    return prisma.product.create({
      data: input
    });
  },

  list() {
    return prisma.product.findMany({
      where: { deletedAt: null },
      orderBy: { createdAt: 'desc' }
    });
  }
};
```

## 4. Buat Controller

```ts
// src/modules/products/product.controller.ts
import { asyncHandler } from '../../shared/middlewares/async-handler.js';
import { successResponse } from '../../shared/utils/api-response.js';
import { productService } from './product.service.js';

export const createProduct = asyncHandler(async (req, res) => {
  const product = await productService.create(req.body);
  res.status(201).json(successResponse(product, 'Product created'));
});

export const listProducts = asyncHandler(async (_req, res) => {
  const products = await productService.list();
  res.json(successResponse(products));
});
```

## 5. Buat Route

```ts
// src/modules/products/product.routes.ts
import { Router } from 'express';
import { authenticate, authorize } from '../../shared/middlewares/auth.middleware.js';
import { validate } from '../../shared/middlewares/validate.middleware.js';
import { createProduct, listProducts } from './product.controller.js';
import { createProductSchema } from './product.validation.js';

export const productRoutes = Router();

productRoutes.get('/', listProducts);
productRoutes.post('/', authenticate, authorize('ADMIN'), validate(createProductSchema), createProduct);
```

## 6. Daftarkan Route

Tambahkan ke `src/routes.ts`.

```ts
import { productRoutes } from './modules/products/product.routes.js';

router.use('/products', productRoutes);
```

## Catatan Pola

- Route hanya mengurus URL, middleware, dan dokumentasi Swagger.
- Controller hanya mengurus request dan response.
- Service mengurus business logic dan query database.
- Validation mengurus bentuk input.
- Gunakan `AppError` untuk error yang memang diharapkan.
- Gunakan `asyncHandler` agar error async otomatis masuk ke error middleware.
