import React from 'react';
import { StyleSheet, TouchableOpacity, ImageBackground, View, Text } from 'react-native';
import { Movie } from '../interfaces';

interface Props {
  movie: Movie;
  onPress?: (id: number) => void;
}

const TrendingCard = ({ movie, onPress }: Props) => {
  const posterUri = (movie as any).poster_url || 
                    (movie.poster_path ? `https://image.tmdb.org/t/p/w500${movie.poster_path}` : null);

  return (
    <TouchableOpacity 
      style={styles.container} 
      onPress={() => onPress?.(movie.id || (movie as any).movie_id)}
      activeOpacity={0.7}
    >
      {posterUri ? (
        <ImageBackground
          source={{ uri: posterUri }}
          style={styles.poster}
          imageStyle={styles.posterImage}
        />
      ) : (
        <View style={styles.fallbackContainer}>
          <Text style={styles.fallbackText}>{movie.title || 'No Title'}</Text>
        </View>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    width: 130,
    height: 200,
    marginRight: 15,
    borderRadius: 12,
    backgroundColor: '#1A1A1A', // 底色，防止加载时闪烁
    overflow: 'hidden',
  },
  poster: {
    flex: 1,
  },
  posterImage: {
    borderRadius: 12,
  },
  fallbackContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 10,
  },
  fallbackText: {
    color: '#9CA3AF',
    fontSize: 12,
    textAlign: 'center',
  }
});

export default TrendingCard;
