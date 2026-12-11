import type { Session, SessionDto } from './authTypes.example';

export const mapSessionDto = (dto: SessionDto): Session => ({
  status: dto.onboarding_required ? 'onboardingRequired' : dto.status,
  user: dto.user
    ? {
        id: dto.user.id,
        displayName: dto.user.display_name,
        email: dto.user.email,
        avatarUrl: dto.user.avatar_url,
      }
    : null,
  permissions: new Set(dto.permissions),
  onboardingRequired: dto.onboarding_required,
});

