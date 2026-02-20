/**
 * Copyright 2016 Facebook, Inc.
 *
 * You are hereby granted a non-exclusive, worldwide, royalty-free license to
 * use, copy, modify, and distribute this software in source code or binary
 * form for use in connection with the web services and APIs provided by
 * Facebook.
 */

import React from 'react';
import { View, TouchableOpacity, StyleSheet, ViewStyle } from 'react-native';
import { Text } from './F8Text';
import F8Colors from './F8Colors';

interface SegmentValue {
  title: string;
  hasUpdates?: boolean;
}

interface Props {
  values: SegmentValue[];
  selectedIndex: number;
  onChange: (index: number) => void;
  style?: ViewStyle;
  backgroundColor?: string;
  textColor?: string;
  borderColor?: string;
}

const F8SegmentedControl = ({
  values,
  selectedIndex,
  onChange,
  style,
  backgroundColor = F8Colors.blue,
  textColor = F8Colors.white,
  borderColor = F8Colors.white,
}: Props) => {
  return (
    <View style={[styles.container, { backgroundColor }, style]}>
      {values.map((value, index) => {
        const isSelected = index === selectedIndex;
        return (
          <TouchableOpacity
            key={value.title}
            activeOpacity={0.8}
            onPress={() => onChange(index)}
            style={[
              styles.button,
              isSelected && { borderColor }
            ]}
          >
            <Text style={[styles.label, { color: textColor }]}>
              {value.title.toUpperCase()}
            </Text>
            {value.hasUpdates && <View style={styles.notificationIcon} />}
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

const BUTTON_HEIGHT = 32;
const NOTIFICATION_ICON_SIZE = 6;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    paddingBottom: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  button: {
    borderColor: 'transparent',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'transparent',
    height: BUTTON_HEIGHT,
    paddingHorizontal: 20,
    borderRadius: BUTTON_HEIGHT / 2,
    borderWidth: 1,
    marginHorizontal: 5,
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
  },
  notificationIcon: {
    position: 'absolute',
    right: 8,
    top: 6,
    width: NOTIFICATION_ICON_SIZE,
    height: NOTIFICATION_ICON_SIZE,
    backgroundColor: F8Colors.yellow,
    borderRadius: NOTIFICATION_ICON_SIZE / 2,
  }
});

export default F8SegmentedControl;
