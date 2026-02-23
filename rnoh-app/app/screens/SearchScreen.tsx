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

const SearchScreen = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // 模拟防抖搜索
  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      if (searchTerm.trim().length > 0) {
        handleSearch(searchTerm);
      } else {
        setMovies([]);
      }
    }, 500);

    return () => clearTimeout(delayDebounceFn);
  }, [searchTerm]);

  const handleSearch = async (query: string) => {
    setLoading(true);
    setError('');
    try {
      const results = await fetchMovies({ query });
      setMovies(results);
      
      // 如果搜索到了结果，尝试更新 Appwrite 计数 (不阻塞 UI)
      if (results.length > 0) {
        updateSearchCount(query, results[0]).catch(() => {});
      }
    } catch (e: any) {
      setError('Search failed. Please try again.');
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
          placeholder="Search through thousands of movies"
          value={searchTerm}
          onChangeText={setSearchTerm}
        />
      </View>

      {loading ? (
        <ActivityIndicator color="#FFD700" style={{ marginTop: 50 }} />
      ) : error ? (
        <Text style={styles.errorText}>{error}</Text>
      ) : movies.length === 0 && searchTerm.length > 0 ? (
        <View style={styles.noResult}>
           <Text style={styles.noResultText}>No movies found for "{searchTerm}"</Text>
        </View>
      ) : (
        <FlatList
          data={movies}
          keyExtractor={(item) => item.id.toString()}
          numColumns={3}
          columnWrapperStyle={styles.columnWrapper}
          contentContainerStyle={styles.listContent}
          renderItem={({ item }) => <MovieCard {...item} />}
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
  errorText: { color: '#FF4444', textAlign: 'center', marginTop: 20 },
  noResult: { flex: 1, alignItems: 'center', marginTop: 50 },
  noResultText: { color: '#9CA3AF', fontSize: 16 },
});

export default SearchScreen;
