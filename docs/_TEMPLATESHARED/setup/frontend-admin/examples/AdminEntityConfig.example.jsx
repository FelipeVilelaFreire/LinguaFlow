import { STRINGS } from '@project/shared-core';
import { API_ENDPOINTS } from '../../shared/config/apiEndpoints';
import { formatDateTime, formatRelativeCount } from '../../shared/utils/formatters';
import { InfoTab, RelationshipsTab, ModerationTab, SystemTab } from './tabs';

const T = STRINGS.admin.members;
const C = STRINGS.admin.common;

const memberStatusVariant = (status) => {
  if (status === 'active') return 'success';
  if (status === 'pending') return 'warning';
  if (status === 'suspended') return 'danger';
  return 'secondary';
};

export const tableColumns = [
  {
    key: 'identity',
    label: T.columns.member,
    type: 'custom',
    sortable: false,
    render: (_value, row) => (
      <div className="adminIdentityCell">
        <span className="adminAvatar">{row.initials}</span>
        <span>
          <strong>{row.displayName}</strong>
          <small>{row.email}</small>
        </span>
      </div>
    ),
  },
  {
    key: 'role',
    label: T.columns.role,
    type: 'badge',
    sortable: true,
    format: (value) => T.roles[value] ?? value,
  },
  {
    key: 'status',
    label: T.columns.status,
    type: 'badge',
    sortable: true,
    getBadgeVariant: memberStatusVariant,
    format: (value) => T.status[value] ?? value,
  },
  {
    key: 'lastActivityAt',
    label: T.columns.lastActivity,
    type: 'custom',
    sortable: true,
    render: (value) => (value ? formatDateTime(value) : C.never),
  },
];

export const filters = [
  {
    name: 'status',
    label: T.filters.status,
    options: [
      { value: 'active', label: T.status.active },
      { value: 'pending', label: T.status.pending },
      { value: 'suspended', label: T.status.suspended },
    ],
  },
  {
    name: 'role',
    label: T.filters.role,
    options: [
      { value: 'member', label: T.roles.member },
      { value: 'manager', label: T.roles.manager },
      { value: 'admin', label: T.roles.admin },
    ],
  },
];

export const formFields = [
  { name: 'displayName', label: T.fields.displayName, type: 'text', required: true },
  { name: 'email', label: T.fields.email, type: 'email', required: true },
  { name: 'role', label: T.fields.role, type: 'select', options: filters[1].options },
  { name: 'status', label: T.fields.status, type: 'select', options: filters[0].options },
];

const config = {
  entity: 'members',
  title: T.title,
  singularTitle: T.singularTitle,
  icon: 'fa-users',
  apiEndpoint: API_ENDPOINTS.members,
  tableColumns,
  filters,
  formFields,
  quickInfo: (data) => [
    {
      label: T.quickInfo.created,
      value: formatDateTime(data.createdAt),
      icon: 'fa-calendar-plus',
      tabIndex: 3,
    },
    {
      label: T.quickInfo.relatedRecords,
      value: formatRelativeCount(data.relatedCount),
      icon: 'fa-link',
      tabIndex: 1,
    },
    {
      label: T.quickInfo.auditEvents,
      value: formatRelativeCount(data.auditCount),
      icon: 'fa-clock-rotate-left',
      tabIndex: 3,
    },
  ],
  getStatusBadges: (data) => [
    {
      label: T.status[data.status] ?? data.status,
      variant: memberStatusVariant(data.status),
      icon: data.status === 'active' ? 'fa-circle-check' : 'fa-circle-exclamation',
    },
  ],
  detailTabs: [
    {
      key: 'info',
      label: T.tabs.info,
      icon: 'fa-circle-info',
      render: (data, formData, isEditing, errors, onChange) => (
        <InfoTab
          data={data}
          formData={formData}
          isEditing={isEditing}
          errors={errors}
          onChange={onChange}
        />
      ),
    },
    {
      key: 'relationships',
      label: T.tabs.relationships,
      icon: 'fa-link',
      badge: (data) => ({ text: String(data.relatedCount ?? 0) }),
      render: (data) => <RelationshipsTab data={data} />,
    },
    {
      key: 'moderation',
      label: T.tabs.moderation,
      icon: 'fa-shield-halved',
      shouldShowTab: (data) => data.requiresModeration || data.status === 'suspended',
      render: (data, _formData, isEditing, _errors, _onChange, onRefresh) => (
        <ModerationTab data={data} isEditing={isEditing} onRefresh={onRefresh} />
      ),
    },
    {
      key: 'system',
      label: T.tabs.system,
      icon: 'fa-database',
      render: (data) => <SystemTab data={data} />,
    },
  ],
};

export default config;
