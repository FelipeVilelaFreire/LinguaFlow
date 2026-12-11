"use client";

import { STRINGS } from "@linguaflow/shared-core";
import { useState } from "react";
import { BaseModal } from "@/src/components/modals";
import styles from "./DevJumpToPhaseModal.module.css";

const SECTIONS_PER_PHASE = 6;

export function DevJumpToPhaseModal({
  onClose,
  onConfirm,
  phasesCount,
}: {
  onClose: () => void;
  onConfirm: (phaseNumber: number, sectionNumber: number) => Promise<void>;
  phasesCount: number;
}) {
  const [selectedPhase, setSelectedPhase] = useState<number | null>(null);
  const [selectedSection, setSelectedSection] = useState(1);
  const [submitting, setSubmitting] = useState(false);

  const phases = Array.from({ length: Math.max(1, phasesCount) }, (_, index) => index + 1);
  const sections = Array.from({ length: SECTIONS_PER_PHASE }, (_, index) => index + 1);

  async function handleConfirm() {
    if (selectedPhase === null || submitting) return;
    setSubmitting(true);
    try {
      await onConfirm(selectedPhase, selectedSection);
      onClose();
    } finally {
      setSubmitting(false);
    }
  }

  const ctaLabel = submitting
    ? STRINGS.adventure.devJumping
    : selectedPhase === null
      ? STRINGS.adventure.devJumpPickPhase
      : STRINGS.adventure.devJumpConfirm(selectedPhase, selectedSection);

  return (
    <BaseModal closeLabel={STRINGS.actions.close} onClose={onClose} panelClassName={styles.modal}>
        <header className={styles.header}>
          <h2>{STRINGS.adventure.devJumpTitle}</h2>
        </header>

        <p className={styles.hint}>{STRINGS.adventure.devJumpHint}</p>

        <span className={styles.label}>{STRINGS.adventure.devJumpPhaseLabel}</span>
        <div className={styles.phaseGrid}>
          {phases.map((phase) => (
            <button
              className={`${styles.pickButton} ${selectedPhase === phase ? styles.selected : ""}`}
              key={phase}
              onClick={() => {
                setSelectedPhase(phase);
                setSelectedSection(1);
              }}
              type="button"
            >
              {phase}
            </button>
          ))}
        </div>

        <span className={styles.label}>{STRINGS.adventure.devJumpSectionLabel}</span>
        <div className={styles.sectionGrid}>
          {sections.map((section) => (
            <button
              className={`${styles.pickButton} ${selectedSection === section ? styles.selected : ""}`}
              disabled={selectedPhase === null}
              key={section}
              onClick={() => setSelectedSection(section)}
              type="button"
            >
              {section}
            </button>
          ))}
        </div>

        <button
          className={styles.confirmButton}
          disabled={selectedPhase === null || submitting}
          onClick={handleConfirm}
          type="button"
        >
          {ctaLabel}
        </button>
    </BaseModal>
  );
}
