import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ActivityIndicator,
  Image,
  FlatList,
  ScrollView,
} from 'react-native';
import useFetch from '../services/usefetch';
import { fetchMovies } from '../services/api';
import { icons } from '../constants/icons';
import { images } from '../constants/images';
import SearchBar from '../components/SearchBar';
import MovieCard from '../components/MovieCard';

const HomeScreen = () => {
  const {
    data: movies,
    loading: moviesLoading,
    error: moviesError,
  } = useFetch(() => fetchMovies({ query: "" }));

  return (
    <View style={styles.container}>
      <Image source={images.bg} style={styles.background} resizeMode="cover" />

      <FlatList
        data={movies}
        keyExtractor={(item) => item.id.toString()}
        numColumns={3}
        columnWrapperStyle={styles.columnWrapper}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <View style={styles.header}>
            <Image source={icons.logo} style={styles.logo} />
            
            <SearchBar placeholder="Search for a movie" />

            <Text style={styles.sectionTitle}>Latest Movies</Text>
            
            {moviesLoading && (
              <ActivityIndicator color="#FFD700" style={{ marginTop: 20 }} />
            )}
            
            {moviesError && (
              <Text style={styles.errorText}>Failed to load movies.</Text>
            )}
          </View>
        }
        renderItem={({ item }) => <MovieCard {...item} />}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#09090E',
  },
  background: {
    position: 'absolute',
    width: '100%',
    height: 300,
    zIndex: 0,
  },
  listContent: {
    paddingHorizontal: 20,
    paddingBottom: 100,
  },
  header: {
    marginTop: 60,
    marginBottom: 20,
    alignItems: 'center',
  },
  logo: {
    width: 48,
    height: 40,
    marginBottom: 20,
  },
  sectionTitle: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: 'bold',
    alignSelf: 'flex-start',
    marginTop: 30,
    marginBottom: 15,
  },
  columnWrapper: {
    justifyContent: 'space-between',
  },
  errorText: {
    color: '#FF4444',
    marginTop: 20,
  },
});

export default HomeScreen;
