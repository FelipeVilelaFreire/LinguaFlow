"use client";

import { getCharacterAvatar, STRINGS } from "@linguaflow/shared-core";
import type { ApiAdventureCharacter } from "@linguaflow/shared-core";
import { CharacterAvatar } from "@/src/components/shared";
import { BaseModal } from "./BaseModal";
import styles from "./AdventureModal.module.css";

export function AdventureCharacterModal({
  character,
  langCode,
  onClose,
}: {
  character: ApiAdventureCharacter;
  langCode: string;
  onClose: () => void;
}) {
  return (
    <BaseModal closeLabel={STRINGS.actions.close} onClose={onClose} panelClassName={styles.characterPanel}>
      <div className={styles.characterHero}>
        <div className={styles.characterAvatarWrapper}>
          <CharacterAvatar
            emoji={character.emoji}
            langCode={langCode}
            name={character.name}
            size={88}
            slug={character.slug || getCharacterAvatar(character.name)?.slug}
          />
        </div>
        <div className={styles.characterHeaderText}>
          <h2 className={styles.characterTitle}>{character.name}</h2>
          <span className={styles.characterRoleBadge}>{character.role}</span>
        </div>
      </div>
      <p className={styles.characterDesc}>{character.description}</p>
      {character.quote ? <blockquote className={styles.characterQuote}>"{character.quote}"</blockquote> : null}
    </BaseModal>
  );
}

