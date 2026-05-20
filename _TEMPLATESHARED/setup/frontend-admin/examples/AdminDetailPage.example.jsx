import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { STRINGS } from '@project/shared-core';
import Button from '../../shared/components/Button/Button';
import Badge from '../../shared/components/Badge/Badge';
import Card from '../../shared/components/Card/Card';
import ConfirmDialog from '../../shared/components/ConfirmDialog/ConfirmDialog';
import EmptyState from '../../shared/components/EmptyState/EmptyState';
import Spinner from '../../shared/components/Spinner/Spinner';
import QuickInfo from '../../shared/components/QuickInfo/QuickInfo';
import AdminTabsView from './AdminTabsView.example';
import { useAdminDetailController } from './useAdminDetailController.example';
import styles from './AdminDetailPage.module.css';

const AdminDetailPage = ({ config }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const C = STRINGS.admin.common;
  const S = STRINGS.admin.detailPage;
  const vm = useAdminDetailController({ config, id, navigate });

  if (vm.loading) return <Spinner text={C.loadingData} />;

  if (vm.error || !vm.data) {
    return (
      <EmptyState
        icon="fa-triangle-exclamation"
        title={S.loadErrorTitle}
        description={S.loadErrorMessage(config.singularTitle)}
        actionLabel={C.retry}
        onAction={vm.loadDetail}
      />
    );
  }

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <button className={styles.backButton} onClick={() => navigate(`/admin/${config.entity}`)}>
          <i className="fas fa-arrow-left" aria-hidden="true" />
          <span>{S.backToList}</span>
        </button>

        <div className={styles.identity}>
          <div className={styles.avatar} aria-hidden="true">
            {vm.data.imageUrl ? <img src={vm.data.imageUrl} alt="" /> : <i className={`fas ${config.icon}`} />}
          </div>
          <div>
            <p className={styles.eyebrow}>{config.singularTitle}</p>
            <h1 className={styles.title}>{vm.isEditing ? S.editEntity(vm.displayName) : vm.displayName}</h1>
            <p className={styles.meta}>{S.idMeta(id)}</p>
            {vm.statusBadges.length > 0 && (
              <div className={styles.badges}>
                {vm.statusBadges.map((badge) => (
                  <Badge key={badge.label} variant={badge.variant} icon={badge.icon}>
                    {badge.label}
                  </Badge>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className={styles.actions}>
          {vm.isEditing ? (
            <>
              <Button variant="ghost" onClick={vm.cancelEdit}>
                {C.cancel}
              </Button>
              <Button icon="fa-floppy-disk" loading={vm.saving} onClick={vm.save}>
                {C.save}
              </Button>
            </>
          ) : (
            <>
              <Button icon="fa-pen" onClick={vm.startEdit}>
                {C.edit}
              </Button>
              <Button variant="danger" icon="fa-trash" onClick={() => vm.setConfirmDelete(true)}>
                {C.delete}
              </Button>
            </>
          )}
        </div>
      </header>

      {config.quickInfo && !vm.isEditing && (
        <QuickInfo cards={config.quickInfo(vm.data)} onCardClick={vm.setActiveTab} />
      )}

      <Card>
        <AdminTabsView
          tabs={vm.visibleTabs}
          data={vm.data}
          formData={vm.formData}
          isEditing={vm.isEditing}
          onChange={vm.changeField}
          activeTab={vm.activeTab}
          onTabChange={vm.setActiveTab}
          onRefresh={vm.loadDetail}
        />
      </Card>

      <ConfirmDialog
        isOpen={vm.confirmDelete}
        title={S.deleteTitle}
        description={S.deleteMessage(config.singularTitle)}
        confirmLabel={C.delete}
        cancelLabel={C.cancel}
        tone="danger"
        onConfirm={vm.remove}
        onCancel={() => vm.setConfirmDelete(false)}
      />
    </div>
  );
};

export default AdminDetailPage;
