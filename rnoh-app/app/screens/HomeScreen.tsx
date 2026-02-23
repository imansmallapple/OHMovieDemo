import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ActivityIndicator,
  Image,
  FlatList,
} from 'react-native';
import { fetchMovies, fetchTrendingMovies } from '../services/api';
import { getTrendingMovies } from '../services/appwrite';
import { icons } from '../constants/icons';
import { images } from '../constants/images';
import SearchBar from '../components/SearchBar';
import MovieCard from '../components/MovieCard';
import TrendingCard from '../components/TrendingCard';

interface Props {
  onSearchPress: () => void;
  onMoviePress: (id: number) => void;
}

const getMovieId = (m: any) => m?.movie_id || m?.id;

const HomeScreen = ({ onSearchPress, onMoviePress }: Props) => {
  const [displayTrending, setDisplayTrending] = useState<any[]>([]);
  const [latestMovies, setLatestMovies] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const initData = async () => {
      setIsLoading(true);
      try {
        const [appwriteRes, tmdbTrendRes, latestRes] = await Promise.all([
          getTrendingMovies().catch(() => []),
          fetchTrendingMovies().catch(() => []),
          fetchMovies({ query: "" }).catch(() => [])
        ]);

        // 1. 强力去重与聚合逻辑
        const seenIds = new Set();
        const finalTrending: any[] = [];

        // 优先放入 Appwrite 数据
        (appwriteRes || []).forEach(m => {
          const mid = getMovieId(m);
          if (mid && !seenIds.has(mid)) {
            seenIds.add(mid);
            finalTrending.push(m);
          }
        });

        // 用 TMDB 数据补齐
        (tmdbTrendRes || []).forEach(m => {
          const mid = getMovieId(m);
          if (mid && !seenIds.has(mid) && finalTrending.length < 10) {
            seenIds.add(mid);
            finalTrending.push(m);
          }
        });
        
        setDisplayTrending(finalTrending);
        setLatestMovies(latestRes || []);
      } catch (e) {
        console.error('Data Init Error:', e);
      } finally {
        setIsLoading(false);
      }
    };
    initData();
  }, []);

  return (
    <View style={styles.container}>
      <Image source={images.bg} style={styles.background} resizeMode="cover" />

      {isLoading ? (
        <ActivityIndicator color="#FFD700" style={{ flex: 1 }} />
      ) : (
        <FlatList
          data={latestMovies}
          keyExtractor={(item) => item.id?.toString() || Math.random().toString()}
          numColumns={3}
          columnWrapperStyle={styles.columnWrapper}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          ListHeaderComponent={
            <View style={styles.header}>
              <Image source={icons.logo} style={styles.logo} />
              <SearchBar placeholder="Search for a movie" onPress={onSearchPress} />

              <View style={styles.section}>
                <Text style={styles.sectionTitle}>Trending Movies</Text>
                <FlatList
                  horizontal
                  data={displayTrending}
                  keyExtractor={(item, index) => `${getMovieId(item)}-${index}`}
                  renderItem={({ item }) => (
                    <TrendingCard movie={item} onPress={onMoviePress} />
                  )}
                  showsHorizontalScrollIndicator={false}
                  contentContainerStyle={styles.horizontalList}
                />
              </View>

              <Text style={styles.sectionTitle}>Latest Movies</Text>
            </View>
          }
          renderItem={({ item }) => (
            <MovieCard {...item} onPress={onMoviePress} />
          )}
          ListFooterComponent={<View style={{ height: 120 }} />}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#09090E' },
  background: { position: 'absolute', width: '100%', height: 300, zIndex: 0 },
  listContent: { paddingHorizontal: 20 },
  header: { marginTop: 60, marginBottom: 20, alignItems: 'center' },
  logo: { width: 48, height: 40, marginBottom: 20 },
  section: { width: '100%', marginVertical: 10 },
  sectionTitle: { color: '#FFFFFF', fontSize: 20, fontWeight: 'bold', alignSelf: 'flex-start', marginTop: 20, marginBottom: 15 },
  horizontalList: { paddingRight: 20 },
  columnWrapper: { justifyContent: 'space-between', marginBottom: 15 },
});

export default HomeScreen;
