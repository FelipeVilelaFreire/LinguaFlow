import type { Profile, ProfileDto } from './profileTypes.example';

export const mapProfileDto = (dto: ProfileDto): Profile => ({
  id: dto.id,
  displayName: dto.display_name,
  username: dto.username,
  email: dto.email,
  avatarUrl: dto.avatar_url,
  bio: dto.bio ?? '',
  isPublic: dto.is_public,
  modes: dto.modes,
  stats: dto.stats,
  links: dto.links,
});

