import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, Image } from 'react-native';
import { getSavedMovies } from '../services/storage';
import { Movie } from '../interfaces';
import MovieCard from '../components/MovieCard';
import { images } from '../constants/images';
import { icons } from '../constants/icons';

interface Props {
  onMoviePress: (id: number) => void;
  isVisible: boolean;
}

const SaveScreen = ({ onMoviePress, isVisible }: Props) => {
  const [savedMovies, setSavedMovies] = useState<Movie[]>([]);

  const loadSaved = async () => {
    const movies = await getSavedMovies();
    setSavedMovies(movies);
  };

  useEffect(() => {
    if (isVisible) {
      loadSaved();
    }
  }, [isVisible]);

  return (
    <View style={styles.container}>
      <Image source={images.bg} style={styles.background} resizeMode="cover" />
      
      <View style={styles.header}>
        <Text style={styles.title}>Saved Movies</Text>
      </View>

      {savedMovies.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Image source={icons.save} style={styles.emptyIcon} tintColor="#1A1A1A" />
          <Text style={styles.emptyText}>You haven't saved any movies yet.</Text>
        </View>
      ) : (
        <FlatList
          data={savedMovies}
          keyExtractor={(item) => item.id.toString()}
          numColumns={3}
          columnWrapperStyle={styles.columnWrapper}
          contentContainerStyle={styles.listContent}
          renderItem={({ item }) => <MovieCard {...item} onPress={onMoviePress} />}
          showsVerticalScrollIndicator={false}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#09090E' },
  background: { position: 'absolute', width: '100%', height: 300, zIndex: 0 },
  header: { marginTop: 60, paddingHorizontal: 20, marginBottom: 20 },
  title: { color: '#FFFFFF', fontSize: 28, fontWeight: 'bold' },
  listContent: { paddingHorizontal: 20, paddingBottom: 100 },
  columnWrapper: { justifyContent: 'space-between' },
  emptyContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', paddingBottom: 100 },
  emptyIcon: { width: 80, height: 80, marginBottom: 20 },
  emptyText: { color: '#9CA3AF', fontSize: 16 },
});

export default SaveScreen;
