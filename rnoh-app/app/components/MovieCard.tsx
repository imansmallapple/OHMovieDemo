import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity, Dimensions } from 'react-native';
import { Movie } from '../interfaces';
import { icons } from '../constants/icons';

const { width } = Dimensions.get('window');
const ITEM_WIDTH = (width - 60) / 3; // 20px padding * 2 + 10px spacing * 2

interface Props extends Movie {
  onPress?: (id: number) => void;
}

const MovieCard = (props: Props) => {
  return (
    <TouchableOpacity 
      style={[styles.container, { width: ITEM_WIDTH }]} 
      onPress={() => props.onPress?.(props.id)}
      activeOpacity={0.7}
    >
      <Image
        source={{
          uri: props.poster_path
            ? `https://image.tmdb.org/t/p/w500${props.poster_path}`
            : 'https://placehold.co/600x400/1a1a1a/FFF.png',
        }}
        style={styles.poster}
        resizeMode="cover"
      />
      <View style={styles.info}>
        <Text style={styles.title} numberOfLines={1}>{props.title}</Text>
        <View style={styles.ratingRow}>
          <Image source={icons.star} style={styles.starIcon} />
          <Text style={styles.ratingText}>{props.vote_average ? props.vote_average.toFixed(1) : 'N/A'}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: { marginBottom: 20 },
  poster: { width: '100%', aspectRatio: 2/3, borderRadius: 12, backgroundColor: '#1A1A1A' },
  info: { marginTop: 8 },
  title: { color: '#FFFFFF', fontSize: 13, fontWeight: '600' },
  ratingRow: { flexDirection: 'row', alignItems: 'center', marginTop: 4 },
  starIcon: { width: 10, height: 10, tintColor: '#FFD700', marginRight: 4 },
  ratingText: { color: '#FFD700', fontSize: 11, fontWeight: 'bold' },
});

export default MovieCard;
