/**
 * Copyright 2016 Facebook, Inc.
 *
 * You are hereby granted a non-exclusive, worldwide, royalty-free license to
 * use, copy, modify, and distribute this software in source code or binary
 * form for use in connection with the web services and APIs provided by
 * Facebook.
 */

import React from 'react';
import { View, Image, StyleSheet, TouchableOpacity, Linking, ViewStyle } from 'react-native';
import { Text, Heading4 } from '../../common/F8Text';
import F8Colors from '../../common/F8Colors';

interface Link {
  logo?: string;
  title: string;
  url?: string;
}

interface Props {
  title?: string;
  links: Link[];
  style?: ViewStyle;
}

const LinksList = ({ title, links, style }: Props) => {
  const handlePress = (url?: string) => {
    if (url) {
      Linking.openURL(url);
    }
  };

  return (
    <View style={style}>
      {title && <Heading4 style={styles.heading}>{title.toUpperCase()}</Heading4>}
      {links.map((link, index) => (
        <TouchableOpacity 
          key={index} 
          style={styles.row} 
          onPress={() => handlePress(link.url)}
        >
          {link.logo && (
            <Image source={{ uri: link.logo }} style={styles.logo} resizeMode="contain" />
          )}
          <Text style={styles.rowTitle} numberOfLines={2}>{link.title}</Text>
          <Text style={styles.chevron}>❯</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  heading: {
    paddingHorizontal: 18,
    marginBottom: 10,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 15,
    paddingHorizontal: 18,
    borderBottomWidth: 1,
    borderBottomColor: F8Colors.colorWithAlpha('black', 0.05),
  },
  logo: {
    width: 30,
    height: 30,
    marginRight: 15,
  },
  rowTitle: {
    flex: 1,
    fontSize: 16,
    color: F8Colors.tangaroa,
  },
  chevron: {
    fontSize: 16,
    color: '#CCC',
    marginLeft: 10,
  }
});

export default LinksList;
