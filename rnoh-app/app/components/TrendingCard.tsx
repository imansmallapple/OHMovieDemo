import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity, ImageBackground } from 'react-native';
import { Movie } from '../interfaces';
import { images } from '../constants/images';

interface Props {
  movie: Movie;
  index: number;
}

const TrendingCard = ({ movie, index }: Props) => {
  return (
    <TouchableOpacity style={styles.container}>
      <ImageBackground
        source={{ uri: `https://image.tmdb.org/t/p/w500${movie.poster_path}` }}
        style={styles.poster}
        imageStyle={styles.posterImage}
      >
        <View style={styles.overlay}>
          <ImageBackground source={images.rankingGradient} style={styles.rankingContainer}>
             <Text style={styles.rankingText}>{index + 1}</Text>
          </ImageBackground>
        </View>
      </ImageBackground>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    width: 127,
    height: 191,
    marginRight: 16,
  },
  poster: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  posterImage: {
    borderRadius: 16,
  },
  overlay: {
    padding: 10,
  },
  rankingContainer: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
    bottom: -15,
    left: -10,
  },
  rankingText: {
    color: '#FFD700',
    fontSize: 24,
    fontWeight: '900',
    textShadowColor: 'rgba(0, 0, 0, 0.75)',
    textShadowOffset: { width: -1, height: 1 },
    textShadowRadius: 10,
  },
});

export default TrendingCard;
