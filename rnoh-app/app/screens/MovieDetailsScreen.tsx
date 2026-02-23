import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  ActivityIndicator,
  Dimensions,
} from 'react-native';
import { fetchMovieDetails } from '../services/api';
import { MovieDetails } from '../interfaces';
import { icons } from '../constants/icons';

interface Props {
  movieId: number;
  onBack: () => void;
}

const MovieInfo = ({ label, value }: { label: string; value?: string | number | null }) => (
  <View style={styles.infoBox}>
    <Text style={styles.infoLabel}>{label}</Text>
    <Text style={styles.infoValue}>{value || "N/A"}</Text>
  </View>
);

const MovieDetailsScreen = ({ movieId, onBack }: Props) => {
  const [movie, setMovie] = useState<MovieDetails | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const data = await fetchMovieDetails(movieId.toString());
        setMovie(data);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [movieId]);

  if (loading) {
    return (
      <View style={[styles.container, styles.center]}>
        <ActivityIndicator size="large" color="#FFD700" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={{ paddingBottom: 100 }}>
        {/* 顶部大幅海报 */}
        <View>
          <Image
            source={{ uri: `https://image.tmdb.org/t/p/w500${movie?.poster_path}` }}
            style={styles.mainPoster}
            resizeMode="stretch"
          />
          {/* 播放按钮 */}
          <TouchableOpacity style={styles.playBtn}>
            <Image source={icons.play} style={styles.playIcon} resizeMode="stretch" />
          </TouchableOpacity>
        </View>

        {/* 详情内容区域 */}
        <View style={styles.detailsContent}>
          <Text style={styles.title}>{movie?.title}</Text>
          
          <View style={styles.metaRow}>
            <Text style={styles.metaText}>{movie?.release_date?.split("-")[0]} • </Text>
            <Text style={styles.metaText}>{movie?.runtime}m</Text>
          </View>

          {/* 评分栏 */}
          <View style={styles.ratingBar}>
            <Image source={icons.star} style={styles.starIcon} />
            <Text style={styles.ratingText}>{Math.round(movie?.vote_average ?? 0)}/10</Text>
            <Text style={styles.voteCount}>({movie?.vote_count} votes)</Text>
          </View>

          <MovieInfo label="Overview" value={movie?.overview} />
          
          <MovieInfo
            label="Genres"
            value={movie?.genres?.map((g) => g.name).join(" • ")}
          />

          <View style={styles.statsGrid}>
            <MovieInfo
              label="Budget"
              value={`$${(movie?.budget ?? 0) / 1_000_000} million`}
            />
            <MovieInfo
              label="Revenue"
              value={`$${Math.round((movie?.revenue ?? 0) / 1_000_000)} million`}
            />
          </View>

          <MovieInfo
            label="Production Companies"
            value={movie?.production_companies?.map((c) => c.name).join(" • ")}
          />
        </View>
      </ScrollView>

      {/* 底部固定返回按钮 */}
      <TouchableOpacity 
        style={styles.fixedBackBtn} 
        onPress={onBack}
        activeOpacity={0.8}
      >
        <Image source={icons.arrow} style={styles.backArrow} tintColor="#FFF" />
        <Text style={styles.backBtnText}>Go Back</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#09090E' },
  center: { justifyContent: 'center', alignItems: 'center' },
  mainPoster: { width: '100%', height: 550 },
  playBtn: { position: 'absolute', bottom: 20, right: 20, width: 56, height: 56, borderRadius: 28, backgroundColor: '#FFFFFF', justifyContent: 'center', alignItems: 'center' },
  playIcon: { width: 24, height: 28, marginLeft: 4 },
  detailsContent: { paddingHorizontal: 20, marginTop: 20 },
  title: { color: '#FFFFFF', fontSize: 24, fontWeight: 'bold' },
  metaRow: { flexDirection: 'row', marginTop: 8 },
  metaText: { color: '#9CA3AF', fontSize: 14 },
  ratingBar: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#1A1A1A', paddingHorizontal: 10, paddingVertical: 6, borderRadius: 8, marginTop: 12, alignSelf: 'flex-start' },
  starIcon: { width: 16, height: 16, marginRight: 6 },
  ratingText: { color: '#FFFFFF', fontSize: 14, fontWeight: 'bold' },
  voteCount: { color: '#9CA3AF', fontSize: 14, marginLeft: 6 },
  infoBox: { marginTop: 20 },
  infoLabel: { color: '#9CA3AF', fontSize: 14 },
  infoValue: { color: '#FFFFFF', fontSize: 14, fontWeight: 'bold', marginTop: 8 },
  statsGrid: { flexDirection: 'row', justifyContent: 'space-between' },
  fixedBackBtn: { position: 'absolute', bottom: 30, left: 20, right: 20, height: 56, backgroundColor: '#AB8B00', borderRadius: 12, flexDirection: 'row', justifyContent: 'center', alignItems: 'center', zIndex: 100 },
  backArrow: { width: 20, height: 20, marginRight: 8, transform: [{ rotate: '180deg' }] },
  backBtnText: { color: '#FFFFFF', fontSize: 16, fontWeight: 'bold' },
});

export default MovieDetailsScreen;
