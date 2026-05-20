import { useEffect, useMemo, useState } from 'react';
import type { Profile, ProfileViewModel } from './profileTypes.example';
import { profileStrings as S } from './profileStrings.example';

export const useProfileScreen = (
  service: { getMe(): Promise<Profile> }
): ProfileViewModel => {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);

    service.getMe()
      .then((next) => { if (!cancelled) setProfile(next); })
      .catch((err) => { if (!cancelled) setError(err.message); })
      .finally(() => { if (!cancelled) setLoading(false); });

    return () => { cancelled = true; };
  }, [service]);

  return useMemo(() => ({
    profile,
    title: S.title,
    subtitle: S.subtitle,
    editLabel: S.edit,
    visibilityLabel: profile?.isPublic ? S.visibility.public : S.visibility.private,
    sections: S.sections,
    modeLabels: S.modes,
    loading,
    error,
  }), [error, loading, profile]);
};

