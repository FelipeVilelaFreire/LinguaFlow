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
    <BaseModal closeLabel={STRINGS.actions.close} onClose={onClose} panelClassName={styles.panel}>
      <div className={styles.hero}>
        <CharacterAvatar
          emoji={character.emoji}
          langCode={langCode}
          name={character.name}
          size={82}
          slug={character.slug || getCharacterAvatar(character.name)?.slug}
        />
        <div>
          <h2 className={styles.title}>{character.name}</h2>
          <p>{character.role}</p>
        </div>
      </div>
      <p className={styles.description}>{character.description}</p>
      {character.quote ? <blockquote className={styles.quote}>"{character.quote}"</blockquote> : null}
    </BaseModal>
  );
}

