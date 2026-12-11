import React from 'react';
import { useNavigate } from 'react-router-dom';
import { STRINGS } from '@project/shared-core';
import Button from '../../shared/components/Button/Button';
import Card from '../../shared/components/Card/Card';
import EmptyState from '../../shared/components/EmptyState/EmptyState';
import Spinner from '../../shared/components/Spinner/Spinner';
import ConfirmDialog from '../../shared/components/ConfirmDialog/ConfirmDialog';
import AdminTable from '../../shared/components/AdminTable/AdminTable';
import { useAdminListController } from './useAdminListController.example';
import styles from './AdminListPage.module.css';

const AdminListPage = ({ config }) => {
  const navigate = useNavigate();
  const C = STRINGS.admin.common;
  const S = STRINGS.admin.listPage;
  const vm = useAdminListController({ config, navigate });

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div>
          <p className={styles.eyebrow}>{S.eyebrow}</p>
          <h1 className={styles.title}>
            <i className={`fas ${config.icon}`} aria-hidden="true" />
            {config.title}
          </h1>
          <p className={styles.subtitle}>{S.count(vm.rows.length)}</p>
        </div>
        <Button icon="fa-plus" onClick={vm.create}>
          {S.addEntity(config.singularTitle)}
        </Button>
      </header>

      <Card className={styles.filters}>
        <label className={styles.searchField}>
          <span>{C.search}</span>
          <input
            value={vm.search}
            onChange={(event) => vm.setSearch(event.target.value)}
            placeholder={S.searchPlaceholder(config.title)}
          />
        </label>

        {(config.filters ?? []).map((filter) => (
          <label key={filter.name} className={styles.filterField}>
            <span>{filter.label}</span>
            <select
              value={vm.filters[filter.name] ?? ''}
              onChange={(event) =>
                vm.setFilters((current) => ({ ...current, [filter.name]: event.target.value }))
              }
            >
              <option value="">{C.all}</option>
              {filter.options.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </label>
        ))}
      </Card>

      <Card noPadding>
        {vm.loading ? (
          <Spinner text={C.loadingData} />
        ) : vm.error ? (
          <EmptyState
            icon="fa-triangle-exclamation"
            title={S.errorTitle}
            description={S.errorDescription}
            actionLabel={C.retry}
            onAction={vm.retry}
          />
        ) : vm.rows.length === 0 ? (
          <EmptyState
            icon={config.icon}
            title={S.emptyTitle(config.title)}
            description={S.emptySubtitle(config.singularTitle)}
            actionLabel={S.addEntity(config.singularTitle)}
            onAction={vm.create}
          />
        ) : (
          <AdminTable
            columns={config.tableColumns}
            rows={vm.rows}
            selectedIds={vm.selectedIds}
            onSelectedIdsChange={vm.setSelectedIds}
            sort={vm.sort}
            onSort={vm.sortBy}
            onRowClick={vm.editRow}
            rowActions={[
              {
                key: 'edit',
                icon: 'fa-pen',
                label: C.edit,
                onClick: vm.editRow,
              },
              {
                key: 'delete',
                icon: 'fa-trash',
                label: C.delete,
                tone: 'danger',
                onClick: vm.setDeleteTarget,
              },
            ]}
          />
        )}
      </Card>

      <ConfirmDialog
        isOpen={Boolean(vm.deleteTarget)}
        title={S.deleteTitle}
        description={S.deleteMessage(config.singularTitle)}
        confirmLabel={C.delete}
        cancelLabel={C.cancel}
        tone="danger"
        onConfirm={vm.deleteSelected}
        onCancel={() => vm.setDeleteTarget(null)}
      />
    </div>
  );
};

export default AdminListPage;
