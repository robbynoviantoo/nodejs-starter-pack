export type PaginationInput = {
  page?: number;
  limit?: number;
};

export function getPagination(input: PaginationInput) {
  const page = Math.max(Number(input.page ?? 1), 1);
  const limit = Math.min(Math.max(Number(input.limit ?? 10), 1), 100);
  const skip = (page - 1) * limit;

  return { page, limit, skip };
}

export function getPaginationMeta(total: number, page: number, limit: number) {
  return {
    total,
    page,
    limit,
    totalPages: Math.ceil(total / limit)
  };
}
