# Card Contract

Cards are reusable render components. They should not fetch data or decide
product rules.

## Props

```ts
type EntityCardProps = {
  title: string;
  description?: string;
  imageUrl?: string | null;
  fallbackInitial?: string;
  statusLabel?: string;
  metadata?: Array<{ key: string; label: string; value: string }>;
  actionLabel?: string;
  onPress?: () => void;
  href?: string;
};
```

## Required Behavior

- Entire card is clickable when it navigates.
- Image area has fixed aspect ratio.
- Long text clamps or wraps without overlapping.
- Metadata count is limited so cards remain scannable.
- Status uses semantic tokens.
