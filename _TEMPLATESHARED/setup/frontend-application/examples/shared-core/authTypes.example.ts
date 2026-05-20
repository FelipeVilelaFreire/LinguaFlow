export type SessionStatus =
  | 'checking'
  | 'unauthenticated'
  | 'authenticated'
  | 'unauthorized'
  | 'onboardingRequired'
  | 'blocked';

export type PermissionKey =
  | 'entity.view'
  | 'entity.create'
  | 'entity.edit'
  | 'entity.delete'
  | 'admin.access';

export type SessionDto = {
  status: SessionStatus;
  user: {
    id: string;
    display_name: string;
    email: string;
    avatar_url: string | null;
  } | null;
  permissions: PermissionKey[];
  onboarding_required: boolean;
};

export type SessionUser = {
  id: string;
  displayName: string;
  email: string;
  avatarUrl: string | null;
};

export type Session = {
  status: SessionStatus;
  user: SessionUser | null;
  permissions: Set<PermissionKey>;
  onboardingRequired: boolean;
};

export type AuthViewModel = {
  status: SessionStatus;
  user: SessionUser | null;
  title: string;
  subtitle: string;
  primaryActionLabel: string;
  secondaryActionLabel: string;
  canEnterApp: boolean;
  canAccessAdmin: boolean;
  isLoading: boolean;
  isUnauthorized: boolean;
};

