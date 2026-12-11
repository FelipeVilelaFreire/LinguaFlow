# Filter Modal Contract

Use for list/search filtering on web and mobile.

## Shared-Core Owns

```ts
type FilterOption = {
  key: string;
  label: string;
  count?: number;
};

type FilterGroup = {
  key: string;
  label: string;
  type: 'single' | 'multi' | 'range' | 'toggle';
  options?: FilterOption[];
};

type FilterState = Record<string, string | string[] | boolean | number>;
```

Shared-core owns selected state, reset behavior, apply payload mapping, and
strings.

## Web Renders

- inline filter bar on desktop;
- BottomModal/filter sheet on mobile viewport;
- apply/reset actions.

## Mobile Renders

- BottomModal;
- sticky apply/reset footer;
- internal scroll;
- safe-area padding.
