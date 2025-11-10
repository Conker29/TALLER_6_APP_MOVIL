import React, { useState, useMemo } from "react";
import { FlatList, RefreshControl, Text, View, TextInput, StyleSheet } from "react-native";
import { CharacterCard } from "../../components/CharacterCard";
import { ErrorState } from "../../components/ErrorState";
import { LoadingState } from "../../components/LoadingState";
import { Character } from "../../src/domain/models/Character.model";
import { useCharacters } from "../../src/presentation/hooks/useCharacters";
import { globalStyles } from "../../src/presentation/styles/globalStyles";

/**
 * Pantalla principal de personajes con búsqueda
 */
export default function CharactersScreen() {
  const { characters, loading, error, loadMore, refresh } = useCharacters();
  const [searchQuery, setSearchQuery] = useState("");

  // Filtrar personajes basado en la búsqueda
  const filteredCharacters = useMemo(() => {
    if (!searchQuery.trim()) {
      return characters;
    }
    
    const query = searchQuery.toLowerCase();
    return characters.filter((character) =>
      character.name.toLowerCase().includes(query) ||
      character.race.toLowerCase().includes(query) ||
      character.affiliation.toLowerCase().includes(query)
    );
  }, [characters, searchQuery]);

  // Estado de carga inicial
  if (loading && characters.length === 0) {
    return <LoadingState message="Cargando personajes..." />;
  }

  // Estado de error
  if (error && characters.length === 0) {
    return <ErrorState message={error} />;
  }

  // Renderizar cada personaje
  const renderCharacter = ({ item }: { item: Character }) => (
    <CharacterCard character={item} />
  );

  // Footer de la lista
  const renderFooter = () => {
    if (!loading) return null;
    return (
      <View style={globalStyles.footerLoader}>
        <Text>Cargando más personajes...</Text>
      </View>
    );
  };

  // Header con búsqueda
  const renderHeader = () => (
    <View style={styles.searchContainer}>
      <TextInput
        style={styles.searchInput}
        placeholder="Buscar por nombre, raza o afiliación..."
        placeholderTextColor="#B8B8B8"
        value={searchQuery}
        onChangeText={setSearchQuery}
        clearButtonMode="while-editing"
      />
      {searchQuery.trim() && (
        <Text style={styles.resultsText}>
          {filteredCharacters.length} resultado(s) encontrado(s)
        </Text>
      )}
    </View>
  );

  return (
    <View style={globalStyles.container}>
      <FlatList
        data={filteredCharacters}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderCharacter}
        onEndReached={loadMore}
        onEndReachedThreshold={0.5}
        ListHeaderComponent={renderHeader}
        ListFooterComponent={renderFooter}
        ListEmptyComponent={
          <View style={globalStyles.emptyContainer}>
            <Text style={globalStyles.emptyText}>
              No se encontraron personajes
            </Text>
          </View>
        }
        refreshControl={
          <RefreshControl refreshing={loading} onRefresh={refresh} />
        }
        contentContainerStyle={globalStyles.listContent}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  searchContainer: {
    marginBottom: 16,
  },
  searchInput: {
    backgroundColor: "#16213E",
    color: "#FFFFFF",
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 8,
    fontSize: 16,
    borderWidth: 1,
    borderColor: "#2E2E48",
  },
  resultsText: {
    color: "#B8B8B8",
    fontSize: 14,
    marginTop: 8,
    textAlign: "center",
  },
});