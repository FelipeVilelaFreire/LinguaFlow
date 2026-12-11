export type ProfileMode = 'user' | 'provider' | 'instructor';

export type ProfileDto = {
  id: string;
  display_name: string;
  username: string;
  email: string;
  avatar_url: string | null;
  bio: string | null;
  is_public: boolean;
  modes: ProfileMode[];
  stats: Array<{ key: string; label: string; value: string }>;
  links: Array<{ key: string; label: string; href: string }>;
};

export type Profile = {
  id: string;
  displayName: string;
  username: string;
  email: string;
  avatarUrl: string | null;
  bio: string;
  isPublic: boolean;
  modes: ProfileMode[];
  stats: Array<{ key: string; label: string; value: string }>;
  links: Array<{ key: string; label: string; href: string }>;
};

export type ProfileViewModel = {
  profile: Profile | null;
  title: string;
  subtitle: string;
  editLabel: string;
  visibilityLabel: string;
  sections: {
    account: string;
    modes: string;
    stats: string;
    links: string;
  };
  modeLabels: Record<ProfileMode, string>;
  loading: boolean;
  error: string | null;
};

