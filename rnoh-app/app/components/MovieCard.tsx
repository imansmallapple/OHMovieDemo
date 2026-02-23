import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { Movie } from '../interfaces';
import { icons } from '../constants/icons';

const MovieCard = (movie: Movie) => {
  return (
    <TouchableOpacity style={styles.container}>
      <Image
        source={{
          uri: movie.poster_path
            ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
            : 'https://placehold.co/600x400/1a1a1a/FFF.png',
        }}
        style={styles.poster}
        resizeMode="cover"
      />
      
      <View style={styles.info}>
        <Text style={styles.title} numberOfLines={1}>
          {movie.title}
        </Text>
        
        <View style={styles.ratingRow}>
          <Image source={icons.star} style={styles.starIcon} />
          <Text style={styles.ratingText}>
            {movie.vote_average ? movie.vote_average.toFixed(1) : 'N/A'}
          </Text>
          <Text style={styles.bullet}> • </Text>
          <Text style={styles.yearText}>
            {movie.release_date ? movie.release_date.split('-')[0] : 'N/A'}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '30%', // 每行3个
    marginBottom: 20,
  },
  poster: {
    width: '100%',
    aspectRatio: 2/3,
    borderRadius: 12,
    backgroundColor: '#1A1A1A',
  },
  info: {
    marginTop: 8,
  },
  title: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  starIcon: {
    width: 12,
    height: 12,
    tintColor: '#FFD700',
    marginRight: 4,
  },
  ratingText: {
    color: '#FFD700',
    fontSize: 12,
    fontWeight: 'bold',
  },
  bullet: {
    color: '#9CA3AF',
    fontSize: 12,
  },
  yearText: {
    color: '#9CA3AF',
    fontSize: 12,
  },
});

export default MovieCard;
