import React from 'react';
import { STRINGS } from '@project/shared-core';
import {
  ASSUMPTION_GROUPS,
  SCENARIOS,
  SHEET_SECTIONS,
} from './AdminDecisionModel.config.example';
import { useAdminDecisionModelController } from './useAdminDecisionModelController.example';
import styles from './AdminDecisionModel.module.css';

const T = STRINGS.admin.decisionModel;

const AdminDecisionModel = () => {
  const vm = useAdminDecisionModelController();

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div>
          <p className={styles.eyebrow}>{T.eyebrow}</p>
          <h1>{T.title}</h1>
          <p>{T.subtitle}</p>
        </div>
        <div className={styles.actions}>
          <button type="button" onClick={vm.openAssumptions}>
            <i className="fas fa-sliders" aria-hidden="true" />
            {T.actions.assumptions}
          </button>
          <button type="button" onClick={vm.openScenarios}>
            <i className="fas fa-layer-group" aria-hidden="true" />
            {T.actions.scenarios}
          </button>
        </div>
      </header>

      <section className={styles.metrics}>
        {vm.metrics.map((metric) => (
          <article key={metric.key} className={styles.metricCard}>
            <i className={`fas ${metric.icon}`} aria-hidden="true" />
            <span>
              <small>{metric.label}</small>
              <strong>{metric.value}</strong>
            </span>
          </article>
        ))}
      </section>

      <section className={styles.sheet}>
        <div className={styles.sheetScroller}>
          <table>
            <thead>
              <tr>
                <th>{T.sheet.metric}</th>
                {vm.projection.slice(0, 12).map((row) => (
                  <th key={row.monthIndex}>{T.sheet.month(row.monthIndex + 1)}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {SHEET_SECTIONS.map((section) => (
                <React.Fragment key={section.key}>
                  <tr className={styles.sectionRow}>
                    <td colSpan={13}>{T.resolve(section.labelKey)}</td>
                  </tr>
                  {section.rows.map((rowDef) => (
                    <tr key={rowDef.key}>
                      <td>{T.resolve(rowDef.labelKey)}</td>
                      {vm.projection.slice(0, 12).map((row) => (
                        <td key={`${rowDef.key}-${row.monthIndex}`}>
                          {rowDef.kind.includes('currency')
                            ? vm.fmtMoney(row[rowDef.key])
                            : vm.fmtNumber(row[rowDef.key])}
                        </td>
                      ))}
                    </tr>
                  ))}
                </React.Fragment>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {vm.openPanel === 'scenarios' && (
        <div className={styles.modalOverlay}>
          <div className={styles.modal}>
            <header>
              <h2>{T.scenarios.title}</h2>
              <button type="button" onClick={vm.closePanel}>{T.actions.close}</button>
            </header>
            <div className={styles.scenarioGrid}>
              {SCENARIOS.map((scenario) => (
                <button key={scenario.key} type="button" onClick={() => vm.applyScenario(scenario)}>
                  {T.resolve(scenario.labelKey)}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {vm.openPanel === 'assumptions' && (
        <div className={styles.modalOverlay}>
          <div className={styles.modal}>
            <header>
              <h2>{T.assumptions.title}</h2>
              <button type="button" onClick={vm.closePanel}>{T.actions.close}</button>
            </header>
            {ASSUMPTION_GROUPS.map((group) => (
              <section key={group.key} className={styles.assumptionGroup}>
                <h3>{T.resolve(group.titleKey)}</h3>
                {group.fields.map((field) => (
                  <label key={field.key}>
                    <span>{T.resolve(field.labelKey)}</span>
                    <input
                      type="number"
                      value={vm.assumptions[field.key]}
                      onChange={(event) => vm.updateAssumption(field.key, event.target.value)}
                    />
                  </label>
                ))}
              </section>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDecisionModel;
