export const entityRoutes = {
  list: '/entities',
  detail: (id: string) => `/entities/${id}`,
  create: '/entities/create',
  edit: (id: string) => `/entities/${id}/edit`,
};
