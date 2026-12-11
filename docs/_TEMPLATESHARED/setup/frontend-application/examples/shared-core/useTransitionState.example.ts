import type { TransitionViewModel } from './transitionTypes.example';
import { transitionStrings as S } from './transitionStrings.example';

export const useTransitionState = (
  kind: keyof typeof S,
  options: { isBlocking?: boolean } = {}
): TransitionViewModel => ({
  title: S[kind].title,
  description: S[kind].description,
  destinationLabel: S[kind].destinationLabel,
  isBlocking: Boolean(options.isBlocking),
});

