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
import { Text, Paragraph } from '../../common/F8Text';
import F8Colors from '../../common/F8Colors';
import { FriendsSchedule } from '../../store/reducers/friendsSchedules';

interface Props {
  friend: FriendsSchedule;
  onPress: () => void;
}

const FriendCell = ({ friend, onPress }: Props) => {
  const sessionCount = Object.keys(friend.schedule).length;

  return (
    <TouchableOpacity style={styles.cell} onPress={onPress}>
      <View style={styles.avatar}>
        <Text style={styles.avatarText}>{friend.name.charAt(0).toUpperCase()}</Text>
      </View>
      <View style={styles.content}>
        <Text style={styles.name}>{friend.name}</Text>
        <Paragraph style={styles.info}>
          {sessionCount} session{sessionCount !== 1 ? 's' : ''} added
        </Paragraph>
      </View>
      <View style={styles.chevron}>
        <Text style={{ color: '#CCC' }}>❯</Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  cell: {
    flexDirection: 'row',
    padding: 15,
    backgroundColor: 'white',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: F8Colors.colorWithAlpha('black', 0.05),
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: F8Colors.blue,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
  content: {
    flex: 1,
    marginLeft: 15,
  },
  name: {
    fontSize: 16,
    color: F8Colors.tangaroa,
    fontWeight: '600',
  },
  info: {
    fontSize: 13,
    color: F8Colors.lightText,
  },
  chevron: {
    marginLeft: 10,
  }
});

export default FriendCell;
