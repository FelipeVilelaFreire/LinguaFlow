import { mapProfileDto } from './profileMappers.example';
import type { Profile, ProfileDto } from './profileTypes.example';

type HttpClient = {
  get<T>(path: string): Promise<T>;
};

export const createProfileService = (http: HttpClient) => ({
  async getMe(): Promise<Profile> {
    return mapProfileDto(await http.get<ProfileDto>('/profile/me/'));
  },
});

