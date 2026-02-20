/**
 * Copyright 2016 Facebook, Inc.
 *
 * You are hereby granted a non-exclusive, worldwide, royalty-free license to
 * use, copy, modify, and distribute this software in source code or binary
 * form for use in connection with the web services and APIs provided by
 * Facebook.
 */

import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import F8Header from './F8Header';
import F8Colors from './F8Colors';
import F8SegmentedControl from './F8SegmentedControl';

interface Props {
  title: string;
  headerBackgroundColor?: string;
  headerTitleColor?: string;
  headerItemsColor?: string;
  segmentedTextColor?: string;
  segmentedBorderColor?: string;
  leftItem?: any;
  rightItem?: any;
  navItem?: any;
  children?: any;
  selectedSegment?: number;
  onSegmentChange?: (segment: number) => void;
}

const ListContainer = (props: Props) => {
  const [idx, setIdx] = useState(props.selectedSegment || 0);

  const segments: any[] = [];
  const content = React.Children.map(props.children, (child, index) => {
    if (child) {
      segments.push({
        title: child.props.title || '',
        hasUpdates: child.props.hasUpdates,
      });
      return child;
    }
    return null;
  });

  const handleSelectSegment = (index: number) => {
    setIdx(index);
    if (props.onSegmentChange) {
      props.onSegmentChange(index);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.headerWrapper}>
        <F8Header
          title={props.title}
          backgroundColor={props.headerBackgroundColor}
          titleColor={props.headerTitleColor}
          itemsColor={props.headerItemsColor}
          leftItem={props.leftItem}
          rightItem={props.rightItem}
          navItem={props.navItem}
        />
        {segments.length > 1 && (
          <F8SegmentedControl
            values={segments}
            selectedIndex={idx}
            onChange={handleSelectSegment}
            backgroundColor={props.headerBackgroundColor}
            textColor={props.segmentedTextColor}
            borderColor={props.segmentedBorderColor}
          />
        )}
      </View>
      <View style={styles.content}>
        {Array.isArray(content) ? content[idx] : content}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: F8Colors.white,
  },
  headerWrapper: {
    zIndex: 10,
  },
  content: {
    flex: 1,
  }
});

export default ListContainer;
