export const ADMIN_PAGE_SIZE = 20;

export function getPageParams(searchParams: URLSearchParams) {
  const requestedPage = Number(searchParams.get("page"));
  const page = Number.isInteger(requestedPage) && requestedPage > 0 ? requestedPage : 1;

  return {
    page,
    pageSize: ADMIN_PAGE_SIZE,
    skip: (page - 1) * ADMIN_PAGE_SIZE,
  };
}

export function getPageMetadata(page: number, total: number) {
  return {
    page,
    pageSize: ADMIN_PAGE_SIZE,
    total,
    totalPages: Math.ceil(total / ADMIN_PAGE_SIZE),
  };
}

export function escapeRegex(value: string) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
