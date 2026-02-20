/**
 * Copyright 2016 Facebook, Inc.
 *
 * You are hereby granted a non-exclusive, worldwide, royalty-free license to
 * use, copy, modify, and distribute this software in source code or binary
 * form for use in connection with the web services and APIs provided by
 * Facebook.
 */

import React from 'react';
import { View } from 'react-native';
import { useSelector } from 'react-redux';
import { RootState } from '../../store';
import PureListView from '../../common/PureListView';
import FriendCell from './FriendCell';
import EmptySchedule from './EmptySchedule';
import F8Button from '../../common/F8Button';
import { FriendsSchedule } from '../../store/reducers/friendsSchedules';

interface Props {
  onSelectFriend: (friend: FriendsSchedule) => void;
  onLoginPress: () => void;
  title?: string;
}

const FriendsListView = ({ onSelectFriend, onLoginPress, title }: Props) => {
  const friends = useSelector((state: RootState) => state.friendsSchedules);
  const user = useSelector((state: RootState) => state.user);

  return (
    <PureListView
      title={title}
      data={friends}
      renderItem={({ item }) => (
        <FriendCell 
          friend={item} 
          onPress={() => onSelectFriend(item)} 
        />
      )}
      renderEmptyList={(containerHeight) => (
        !user.isLoggedIn ? (
          <EmptySchedule 
            style={{ height: containerHeight }}
            title="Log in to see your friends at F8."
            text="You’ll be able to view each other’s custom schedules."
          >
            <F8Button caption="Log in with Facebook" onPress={onLoginPress} />
          </EmptySchedule>
        ) : (
          <EmptySchedule 
            style={{ height: containerHeight }}
            text={"Friends using the F8 app\nwill appear here."}
          >
            <F8Button 
              theme="bordered" 
              caption="Invite Friends" 
              onPress={() => {}} 
            />
          </EmptySchedule>
        )
      )}
    />
  );
};

export default FriendsListView;
