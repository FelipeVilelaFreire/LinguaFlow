import React from 'react';
import { useNavigate } from 'react-router-dom';
import { STRINGS } from '@project/shared-core';
import Button from '../../shared/components/Button/Button';
import Card from '../../shared/components/Card/Card';
import FormBuilder from '../../shared/components/forms/FormBuilder/FormBuilder';
import { useAdminCreateController } from './useAdminCreateController.example';
import styles from './AdminFormPage.module.css';

const AdminFormPage = ({ config }) => {
  const navigate = useNavigate();
  const C = STRINGS.admin.common;
  const S = STRINGS.admin.formPage;
  const vm = useAdminCreateController({ config, navigate });

  const handleSubmit = async (event) => {
    event.preventDefault();
    await vm.submit();
  };

  return (
    <form className={styles.page} onSubmit={handleSubmit}>
      <header className={styles.header}>
        <button type="button" className={styles.backButton} onClick={() => navigate(`/admin/${config.entity}`)}>
          <i className="fas fa-arrow-left" aria-hidden="true" />
          {S.backToList}
        </button>
        <div>
          <p className={styles.eyebrow}>{config.singularTitle}</p>
          <h1>{S.createTitle(config.singularTitle)}</h1>
          <p>{S.createSubtitle(config.singularTitle)}</p>
        </div>
      </header>

      {vm.errors._global && <div className={styles.errorBanner}>{vm.errors._global}</div>}

      <Card className={styles.formCard}>
        <FormBuilder
          fields={config.formFields}
          data={vm.formData}
          errors={vm.errors}
          onChange={vm.changeField}
        />
      </Card>

      <footer className={styles.footer}>
        <Button type="button" variant="ghost" onClick={() => navigate(`/admin/${config.entity}`)}>
          {C.cancel}
        </Button>
        <Button type="submit" icon="fa-floppy-disk" loading={vm.saving}>
          {C.create}
        </Button>
      </footer>
    </form>
  );
};

export default AdminFormPage;
