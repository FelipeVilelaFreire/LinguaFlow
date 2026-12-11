import type { EntityDto, EntityFormValues } from './entityTypes.example';
import { mapEntityDto, mapEntityFormToPayload } from './entityMappers.example';

export type HttpClient = {
  get<T>(path: string, params?: Record<string, unknown>): Promise<T>;
  post<T>(path: string, body?: unknown): Promise<T>;
  patch<T>(path: string, body?: unknown): Promise<T>;
};

export const createEntityService = (http: HttpClient) => ({
  async list(params?: { search?: string; status?: string }) {
    const payload = await http.get<{ results: EntityDto[] } | EntityDto[]>('/entities/', params);
    const rows = Array.isArray(payload) ? payload : payload.results;
    return rows.map(mapEntityDto);
  },

  async getById(id: string) {
    const payload = await http.get<EntityDto>(`/entities/${id}/`);
    return mapEntityDto(payload);
  },

  async create(values: EntityFormValues) {
    const payload = await http.post<EntityDto>('/entities/', mapEntityFormToPayload(values));
    return mapEntityDto(payload);
  },

  async update(id: string, values: EntityFormValues) {
    const payload = await http.patch<EntityDto>(`/entities/${id}/`, mapEntityFormToPayload(values));
    return mapEntityDto(payload);
  },
});
