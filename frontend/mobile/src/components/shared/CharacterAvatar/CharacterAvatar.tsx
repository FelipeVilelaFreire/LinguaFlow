import { Image, Text } from "react-native";
import type { ImageSourcePropType, ImageStyle, StyleProp, TextStyle } from "react-native";
import { getCharacterImageCandidates } from "@linguaflow/shared-core";

const CHARACTER_IMAGES: Record<string, ImageSourcePropType> = {
  "de/characters/bauer_elias.png": require("../../../../assets/de/characters/bauer_elias.png"),
  "de/characters/friedrich.png": require("../../../../assets/de/characters/friedrich.png"),
  "de/characters/greta.png": require("../../../../assets/de/characters/greta.png"),
  "de/characters/hanna_baeckerin.png": require("../../../../assets/de/characters/hanna_baeckerin.png"),
  "de/characters/inspektor.png": require("../../../../assets/de/characters/inspektor.png"),
  "de/characters/joao.png": require("../../../../assets/de/characters/joao.png"),
  "de/characters/katharina.png": require("../../../../assets/de/characters/katharina.png"),
  "de/characters/klara.png": require("../../../../assets/de/characters/klara.png"),
  "de/characters/lina.png": require("../../../../assets/de/characters/lina.png"),
  "de/characters/markthaendler.png": require("../../../../assets/de/characters/markthaendler.png"),
  "de/characters/marta_heilerin.png": require("../../../../assets/de/characters/marta_heilerin.png"),
  "de/characters/otto.png": require("../../../../assets/de/characters/otto.png"),
  "de/characters/vogt.png": require("../../../../assets/de/characters/vogt.png"),
  "de/characters/waechter.png": require("../../../../assets/de/characters/waechter.png"),
  "es/characters/alcalde.png": require("../../../../assets/es/characters/alcalde.png"),
  "es/characters/catalina.png": require("../../../../assets/es/characters/catalina.png"),
  "es/characters/don_miguel.png": require("../../../../assets/es/characters/don_miguel.png"),
  "es/characters/dona_lucia.jpg": require("../../../../assets/es/characters/dona_lucia.jpg"),
  "es/characters/ernesto.png": require("../../../../assets/es/characters/ernesto.png"),
  "es/characters/inspector.png": require("../../../../assets/es/characters/inspector.png"),
  "es/characters/james.png": require("../../../../assets/es/characters/james.png"),
  "es/characters/maria.jpg": require("../../../../assets/es/characters/maria.jpg"),
  "es/characters/mercader.png": require("../../../../assets/es/characters/mercader.png"),
  "es/characters/miguel.png": require("../../../../assets/es/characters/miguel.png"),
  "es/characters/rodrigo.png": require("../../../../assets/es/characters/rodrigo.png"),
  "es/characters/rosa.png": require("../../../../assets/es/characters/rosa.png"),
  "es/characters/senora_carmen.png": require("../../../../assets/es/characters/senora_carmen.png"),
  "es/characters/sofia.png": require("../../../../assets/es/characters/sofia.png"),
  "es/characters/valentina.png": require("../../../../assets/es/characters/valentina.png"),
  "es/characters/vigilante.png": require("../../../../assets/es/characters/vigilante.png"),
  "it/characters/antonio_contadino.png": require("../../../../assets/it/characters/antonio_contadino.png"),
  "it/characters/bianca.png": require("../../../../assets/it/characters/bianca.png"),
  "it/characters/chiara.png": require("../../../../assets/it/characters/chiara.png"),
  "it/characters/donna_elena.png": require("../../../../assets/it/characters/donna_elena.png"),
  "it/characters/giulia_fornaia.png": require("../../../../assets/it/characters/giulia_fornaia.png"),
  "it/characters/guardia.png": require("../../../../assets/it/characters/guardia.png"),
  "it/characters/ispettore.png": require("../../../../assets/it/characters/ispettore.png"),
  "it/characters/lucia_guaritrice.png": require("../../../../assets/it/characters/lucia_guaritrice.png"),
  "it/characters/mateusz.png": require("../../../../assets/it/characters/mateusz.png"),
  "it/characters/mercante.png": require("../../../../assets/it/characters/mercante.png"),
  "it/characters/nico.png": require("../../../../assets/it/characters/nico.png"),
  "it/characters/pietro.png": require("../../../../assets/it/characters/pietro.png"),
  "it/characters/podesta.png": require("../../../../assets/it/characters/podesta.png"),
  "it/characters/sally.png": require("../../../../assets/it/characters/sally.png"),
};

export function CharacterAvatar({
  slug,
  emoji,
  name,
  langCode = "ES",
  size = 48,
  style,
  decorative = false,
}: {
  slug?: string | null;
  emoji?: string | null;
  name: string;
  langCode?: string;
  size?: number;
  style?: StyleProp<ImageStyle>;
  decorative?: boolean;
}) {
  const candidate = getCharacterImageCandidates({ langCode, slug })
    .map((src) => src.replace(/^\/+/, ""))
    .find((src) => CHARACTER_IMAGES[src]);

  if (candidate) {
    return (
      <Image
        accessibilityElementsHidden={decorative}
        accessibilityLabel={decorative ? undefined : name}
        accessible={!decorative}
        source={CHARACTER_IMAGES[candidate]}
        style={[{ borderRadius: size / 2, height: size, width: size }, style]}
      />
    );
  }

  return (
    <Text accessible={!decorative} accessibilityElementsHidden={decorative} style={[fallbackStyle(size), style as StyleProp<TextStyle>]}>
      {emoji || name.charAt(0).toUpperCase()}
    </Text>
  );
}

function fallbackStyle(size: number): TextStyle {
  return {
    borderRadius: size / 2,
    fontSize: Math.max(16, Math.round(size * 0.46)),
    height: size,
    overflow: "hidden",
    paddingTop: Math.max(4, Math.round(size * 0.18)),
    textAlign: "center",
    width: size,
  };
}
