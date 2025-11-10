import { Image } from "expo-image";
import { useRouter } from "expo-router";
import React from "react";
import { Text, TouchableOpacity, View, StyleSheet } from "react-native";
import { Character } from "../src/domain/models/Character.model";
import { globalStyles } from "../src/presentation/styles/globalStyles";

interface CharacterCardProps {
  character: Character;
}

export const CharacterCard: React.FC<CharacterCardProps> = ({ character }) => {
  const router = useRouter();

  const handlePress = () => {
    router.push(`/character/${character.id}`);
  };

  return (
    <TouchableOpacity
      style={globalStyles.characterCard}
      onPress={handlePress}
      activeOpacity={0.7}
    >
      <Image
        source={{ uri: character.image }}
        style={globalStyles.characterImage}
        contentFit="contain"
        transition={300}
      />
      <View style={globalStyles.characterInfo}>
        <Text style={globalStyles.characterName} numberOfLines={1}>
          {character.name}
        </Text>
        <Text style={globalStyles.characterRace}>
          {character.race} • {character.gender}
        </Text>
        <Text style={globalStyles.characterKi}>Ki: {character.ki}</Text>
        
        {/* INFORMACIÓN ADICIONAL */}
        <View style={styles.additionalInfo}>
          <Text style={styles.infoLabel}>Ki Máximo:</Text>
          <Text style={styles.infoValue}>{character.maxKi}</Text>
        </View>
        
        <View style={styles.additionalInfo}>
          <Text style={styles.infoLabel}>Afiliación:</Text>
          <Text style={styles.infoValue} numberOfLines={1}>
            {character.affiliation}
          </Text>
        </View>
        
        {character.transformations && character.transformations.length > 0 && (
          <View style={styles.transformationBadge}>
            <Text style={styles.transformationText}>
              🔥 {character.transformations.length} transformación(es)
            </Text>
          </View>
        )}
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  additionalInfo: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 4,
  },
  infoLabel: {
    fontSize: 12,
    color: "#B8B8B8",
    marginRight: 6,
  },
  infoValue: {
    fontSize: 12,
    color: "#FFD700",
    fontWeight: "600",
    flex: 1,
  },
  transformationBadge: {
    backgroundColor: "#FF6B00",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    marginTop: 6,
    alignSelf: "flex-start",
  },
  transformationText: {
    color: "#FFFFFF",
    fontSize: 11,
    fontWeight: "bold",
  },
});