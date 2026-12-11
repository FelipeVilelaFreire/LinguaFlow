import { useMemo, useState } from 'react';
import { STRINGS } from '@project/shared-core';

export const useAdminTransitionController = () => {
  const [transition, setTransition] = useState(null);
  const T = STRINGS.admin.transitions;

  const vm = useMemo(() => {
    if (!transition) return null;
    const copy = T[transition.kind];
    return {
      title: copy.title,
      description: copy.description,
      destinationLabel: copy.destinationLabel,
      isBlocking: transition.isBlocking,
    };
  }, [T, transition]);

  return {
    transition: vm,
    clearTransition: () => setTransition(null),
    startTransition: (kind, options = {}) => setTransition({
      kind,
      isBlocking: Boolean(options.isBlocking),
    }),
  };
};

