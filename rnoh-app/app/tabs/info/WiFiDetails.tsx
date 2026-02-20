/**
 * Copyright 2016 Facebook, Inc.
 *
 * You are hereby granted a non-exclusive, worldwide, royalty-free license to
 * use, copy, modify, and distribute this software in source code or binary
 * form for use in connection with the web services and APIs provided by
 * Facebook.
 */

import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Paragraph, Heading4 } from '../../common/F8Text';

interface Props {
  network: string;
  password: string;
}

const WiFiDetails = ({ network, password }: Props) => {
  return (
    <View style={styles.container}>
      <View style={styles.column}>
        <Heading4 style={styles.label}>WI-FI NETWORK</Heading4>
        <Paragraph>{network}</Paragraph>
      </View>
      <View style={styles.column}>
        <Heading4 style={styles.label}>PASSWORD</Heading4>
        <Paragraph>{password}</Paragraph>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    paddingVertical: 10,
  },
  column: {
    paddingHorizontal: 18,
    flex: 1,
  },
  label: {
    fontSize: 12,
    color: '#999',
    marginBottom: 4,
  }
});

export default WiFiDetails;
