import { Feather } from "@expo/vector-icons";
import { STRINGS, contentService } from "@linguaflow/shared-core";
import type { Favorite } from "@linguaflow/shared-core";
import { useEffect, useMemo, useState } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";
import { styles } from "./VocabularyScreen.styles";

export function VocabularyScreen() {
  const [favorites, setFavorites] = useState<Favorite[]>([]);
  const [filter, setFilter] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    contentService.listFavorites()
      .then(setFavorites)
      .catch(() => setError(true))
      .finally(() => setLoading(false));
  }, []);

  const scenarios = useMemo(() => getUnique(favorites.map((favorite) => favorite.phrase.scenario_title)), [favorites]);
  const filtered = filter ? favorites.filter((favorite) => favorite.phrase.scenario_title === filter) : favorites;

  async function removeFavorite(id: number) {
    await contentService.removeFavorite(id);
    setFavorites((current) => current.filter((favorite) => favorite.id !== id));
  }

  if (loading) return <VocabularySkeleton />;
  if (error) return <State message={STRINGS.vocabulary.loadError} />;

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Text style={styles.eyebrow}>{STRINGS.vocabulary.eyebrow}</Text>
        <Text style={styles.title}>{STRINGS.vocabulary.title}</Text>
        <Text style={styles.subtitle}>{STRINGS.vocabulary.subtitle}</Text>
      </View>

      {scenarios.length > 0 ? (
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filters}>
          <Pressable style={[styles.filter, filter === null ? styles.selected : null]} onPress={() => setFilter(null)}>
            <Text style={filter === null ? styles.selectedText : styles.filterText}>{STRINGS.vocabulary.filterAll}</Text>
            <Text style={filter === null ? styles.selectedCount : styles.filterCount}>{favorites.length}</Text>
          </Pressable>
          {scenarios.map((scenario) => (
            <Pressable
              style={[styles.filter, filter === scenario ? styles.selected : null]}
              key={scenario}
              onPress={() => setFilter(filter === scenario ? null : scenario)}
            >
              <Text style={filter === scenario ? styles.selectedText : styles.filterText}>{scenario}</Text>
            </Pressable>
          ))}
        </ScrollView>
      ) : null}

      {favorites.length === 0 ? <EmptyState /> : null}
      {favorites.length > 0 && filtered.length === 0 ? <Text style={styles.empty}>{STRINGS.vocabulary.filterEmpty}</Text> : null}

      {filtered.map((favorite) => (
        <View style={styles.card} key={favorite.id}>
          <Text style={styles.cardTitle}>{favorite.phrase.target_text}</Text>
          <Text style={styles.cardDetail}>{favorite.phrase.source_text}</Text>
          <View style={styles.cardFooter}>
            {favorite.phrase.scenario_title ? <Text style={styles.badge}>{favorite.phrase.scenario_title}</Text> : <View />}
            <Pressable style={styles.remove} onPress={() => removeFavorite(favorite.id)}>
              <Feather name="trash-2" size={14} color="#dc2626" />
            </Pressable>
          </View>
        </View>
      ))}
    </ScrollView>
  );
}

function EmptyState() {
  return (
    <View style={styles.emptyCard}>
      <View style={styles.emptyIcon}>
        <Feather name="layers" size={24} color="#14b8a6" />
      </View>
      <Text style={styles.emptyTitle}>{STRINGS.vocabulary.emptyTitle}</Text>
      <Text style={styles.emptyDetail}>{STRINGS.vocabulary.emptyDetail}</Text>
    </View>
  );
}

function VocabularySkeleton() {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.headerSkeleton}>
        <View style={styles.skeletonEyebrow} />
        <View style={styles.skeletonTitle} />
        <View style={styles.skeletonSubtitle} />
      </View>
      {[1, 2, 3].map((item) => (
        <View style={styles.skeletonCard} key={item}>
          <View style={styles.skeletonLineWide} />
          <View style={styles.skeletonLine} />
          <View style={styles.skeletonChip} />
        </View>
      ))}
    </ScrollView>
  );
}

function State({ message }: { message: string }) {
  return (
    <View style={styles.state}>
      <Text style={styles.stateText}>{message}</Text>
    </View>
  );
}

function getUnique(values: Array<string | null | undefined>) {
  return Array.from(new Set(values.filter((value): value is string => Boolean(value))));
}
