# Notifications Standard

Notifications are a cross-cutting product system. Treat them as core
infrastructure when the project has authenticated users, invites, approvals,
payments, assignments, moderation, scheduling, or admin operations.

## Layer Ownership

- Backend owns notification truth: creation, recipient, category, read state,
  action-required state, related entity IDs, device tokens, push delivery, and
  permission checks.
- Shared-core owns notification DTO types, API service, text resolution,
  unread-count polling, screen view model, toast queue, and route/deep-link
  metadata mapping.
- Web, mobile, and admin render notification UI only: bell, badge, list,
  action cards, prompt, toast, empty/loading states, and navigation.

Do not create notification state only in a frontend store. The frontend may use
optimistic updates, but the backend must remain authoritative.

## Backend Contract

Create a `backend/apps/notifications/` app when notifications exist.

Required pieces:

- `Notification` model with `user`, `type`, `category`, `title`, `message`,
  `read`, `read_at`, `action_required`, related entity FKs when useful,
  `extra_data`, and indexed timestamps.
- `DeviceToken` model for push tokens with health fields such as
  `last_used_at`, `last_error`, and `last_error_at`.
- `TYPE_CATEGORY_MAP` or equivalent to derive tabs/badges from notification
  type.
- A single creation service/factory that receives recipient, type, copy,
  related objects, action state, and `extra_data`.
- Read-only user notification endpoints filtered by `request.user`.
- Actions for `mark-read`, `mark-all-read`, unread counts, and domain-specific
  action responses such as accept/reject invite.
- Push service is optional, but if present it must be non-blocking for normal
  request/response flows.

Backend response DTO should include:

```json
{
  "id": 1,
  "type": "invite_team",
  "category": "provider",
  "title": "Invite received",
  "message": "You were invited to a team.",
  "read": false,
  "action_required": true,
  "created_at": "2026-05-20T12:00:00Z",
  "read_at": null,
  "provider_name": "Studio",
  "activity_name": null,
  "invite_id": 10,
  "extra_data": {
    "provider_id": 5,
    "actor_name": "Ana"
  },
  "avatar_url": "https://example.com/avatar.jpg"
}
```

## Shared-Core Contract

Shared-core must include:

- `NotificationType` union matching backend types.
- `NotificationCategory` union for tabs/badges.
- `Notification` DTO matching the backend response.
- `notificationsService` with `list`, `getById`, `markAsRead`,
  `markAllAsRead`, `respondToAction` or domain-specific actions, and
  `getUnreadCount`.
- `resolveNotificationText(notification)` using `STRINGS.notifications.*`.
  Backend may send fallback copy, but user-visible frontend copy should be
  resolved through STRINGS when the notification type is known.
- `useNotificationBell({ enabled, pollInterval })`.
- `useNotificationsScreen({ user, onMutationSuccess, onError })`.
- `useNewNotificationsToast({ enabled, pollInterval, maxQueue })` for web or
  desktop surfaces that show toast stacks.

## UI Contract

Web/mobile/admin surfaces should provide:

- `NotificationBell` with count badge and accessible label.
- `NotificationItem` variants for invite/action, content/activity,
  status/result, and system messages.
- Notifications screen with category tabs only when the user has more than one
  relevant category.
- Empty, loading, and error states from reusable UI.
- Permission prompt for push notifications where the platform supports it.
- Toast stack on desktop/web when useful; mobile can rely on push + bell badge.

## Push Contract

Push is optional per project. If implemented:

- web uses public Firebase env vars and a VAPID key;
- mobile uses Expo/Firebase-compatible public config or native setup;
- backend uses a private Firebase service account env var;
- device-token registration/removal happens through authenticated backend
  endpoints;
- token health is observable in admin;
- invalid tokens are marked dead or removed by backend, not hidden in UI;
- push payload contains flat string data for route/deep-link handling.

## Quality Rules

- Every notification type added in backend must be added to shared-core types,
  text resolver, STRINGS in all locales, route/deep-link mapping when needed,
  and UI variant mapping when needed.
- No `alert()`/`confirm()` for notification actions.
- No frontend-only notification action that changes product state.
- No hardcoded notification labels in JSX.
- Polling must be disabled when the user is logged out.
- First toast poll should snapshot existing unread notifications without
  flooding the user.
