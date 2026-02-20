/**
 * Copyright 2016 Facebook, Inc.
 *
 * You are hereby granted a non-exclusive, worldwide, royalty-free license to
 * use, copy, modify, and distribute this software in source code or binary
 * form for use in connection with the web services and APIs provided by
 * Facebook.
 */

import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { Text } from './F8Text';
import F8Colors from './F8Colors';

interface Props {
  rating: number;
  onChange: (rating: number) => void;
  maxStars?: number;
}

const StarRating = ({ rating, onChange, maxStars = 5 }: Props) => {
  const stars = [];
  for (let i = 1; i <= maxStars; i++) {
    stars.push(
      <TouchableOpacity
        key={i}
        onPress={() => onChange(i)}
        style={styles.starContainer}
      >
        <Text style={[styles.star, i <= rating ? styles.active : styles.inactive]}>
          ★
        </Text>
      </TouchableOpacity>
    );
  }

  return (
    <View style={styles.container}>
      {stars}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'center',
    paddingVertical: 10,
  },
  starContainer: {
    paddingHorizontal: 8,
  },
  star: {
    fontSize: 32,
  },
  active: {
    color: F8Colors.yellow,
  },
  inactive: {
    color: F8Colors.colorWithAlpha('black', 0.2),
  },
});

export default StarRating;
