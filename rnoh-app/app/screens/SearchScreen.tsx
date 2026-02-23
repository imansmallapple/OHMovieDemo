import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  ActivityIndicator,
  Image,
} from 'react-native';
import { fetchMovies } from '../services/api';
import { updateSearchCount } from '../services/appwrite';
import MovieCard from '../components/MovieCard';
import SearchBar from '../components/SearchBar';
import { images } from '../constants/images';
import { Movie } from '../interfaces';

interface Props {
  onMoviePress: (id: number) => void;
}

const SearchScreen = ({ onMoviePress }: Props) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      if (searchTerm.trim().length > 0) handleSearch(searchTerm);
      else setMovies([]);
    }, 500);
    return () => clearTimeout(delayDebounceFn);
  }, [searchTerm]);

  const handleSearch = async (query: string) => {
    setLoading(true);
    try {
      const results = await fetchMovies({ query });
      setMovies(results);
      if (results.length > 0) updateSearchCount(query, results[0]).catch(() => {});
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Image source={images.bg} style={styles.background} resizeMode="cover" />
      <View style={styles.header}>
        <Text style={styles.title}>Search</Text>
        <SearchBar
          placeholder="Search movies..."
          value={searchTerm}
          onChangeText={setSearchTerm}
        />
      </View>

      {loading ? (
        <ActivityIndicator color="#FFD700" style={{ marginTop: 50 }} />
      ) : (
        <FlatList
          data={movies}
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
  header: { marginTop: 60, paddingHorizontal: 20, marginBottom: 10 },
  title: { color: '#FFFFFF', fontSize: 28, fontWeight: 'bold', marginBottom: 15 },
  listContent: { paddingHorizontal: 20, paddingBottom: 100 },
  columnWrapper: { justifyContent: 'space-between' },
});

export default SearchScreen;
