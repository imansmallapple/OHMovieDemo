/**
 * Copyright 2016 Facebook, Inc.
 *
 * You are hereby granted a non-exclusive, worldwide, royalty-free license to
 * use, copy, modify, and distribute this software in source code or binary
 * form for use in connection with the web services and APIs provided by
 * Facebook.
 */

import React, { useState } from 'react';
import { FlatList, View, StyleSheet, FlatListProps } from 'react-native';

interface Props extends Omit<FlatListProps<any>, 'data'> {
  data: any[];
  renderEmptyList?: (containerHeight: number) => React.ReactElement | null;
  title?: string; // Used by ListContainer to identify segments
}

const PureListView = (props: Props) => {
  const [containerHeight, setContainerHeight] = useState(0);

  const { data, renderEmptyList, ...rest } = props;

  return (
    <FlatList
      {...rest}
      data={data}
      style={[styles.container, props.style]}
      onLayout={(event) => {
        const { height } = event.nativeEvent.layout;
        setContainerHeight(height);
      }}
      ListEmptyComponent={() => (
        renderEmptyList ? renderEmptyList(containerHeight) : null
      )}
    />
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default PureListView;
