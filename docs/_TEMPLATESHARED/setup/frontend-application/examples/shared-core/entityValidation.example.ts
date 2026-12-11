import type { EntityFormValues } from './entityTypes.example';

export type EntityFormErrors = Partial<Record<keyof EntityFormValues, string>>;

export const validateEntityForm = (
  values: EntityFormValues,
  strings: {
    displayNameRequired: string;
    summaryTooLong: string;
  }
): EntityFormErrors => {
  const errors: EntityFormErrors = {};

  if (!values.displayName.trim()) {
    errors.displayName = strings.displayNameRequired;
  }

  if (values.summary.length > 400) {
    errors.summary = strings.summaryTooLong;
  }

  return errors;
};
