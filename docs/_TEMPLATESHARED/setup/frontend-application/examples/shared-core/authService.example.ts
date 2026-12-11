import { mapSessionDto } from './authMappers.example';
import type { Session, SessionDto } from './authTypes.example';

type HttpClient = {
  get<T>(path: string): Promise<T>;
  post<T>(path: string, body?: unknown): Promise<T>;
};

export const createAuthService = (http: HttpClient) => ({
  async getSession(): Promise<Session> {
    return mapSessionDto(await http.get<SessionDto>('/auth/session/'));
  },
  async signOut(): Promise<void> {
    await http.post('/auth/logout/');
  },
});

