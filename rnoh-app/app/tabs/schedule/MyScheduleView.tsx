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
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../../store';
import ListContainer from '../../common/ListContainer';
import PureListView from '../../common/PureListView';
import { SessionCell } from './SessionCell';
import FriendsListView from './FriendsListView';
import EmptySchedule from './EmptySchedule';
import F8Colors from '../../common/F8Colors';
import F8Button from '../../common/F8Button';
import { Session } from '../../store/reducers/sessions';
import { FriendsSchedule } from '../../store/reducers/friendsSchedules';

interface Props {
  onSelectSession: (session: Session) => void;
  onSelectFriend: (friend: FriendsSchedule) => void;
  onJumpToSchedule: () => void;
  onLoginPress: () => void;
  onSettingsPress: () => void;
}

const MyScheduleView = ({ 
  onSelectSession, 
  onSelectFriend, 
  onJumpToSchedule, 
  onLoginPress,
  onSettingsPress 
}: Props) => {
  const sessions = useSelector((state: RootState) => state.sessions);
  const schedule = useSelector((state: RootState) => state.schedule);
  const user = useSelector((state: RootState) => state.user);
  const navigation = useSelector((state: RootState) => state.navigation);
  const dispatch = useDispatch();

  const renderSessions = (day: number) => {
    const bookmarkedSessions = sessions.filter(s => s.day === day && schedule[s.id]);

    return (
      <PureListView
        title={`Day ${day}`}
        data={bookmarkedSessions}
        renderItem={({ item }) => (
          <SessionCell 
            session={item} 
            onPress={() => onSelectSession(item)} 
          />
        )}
        renderEmptyList={(containerHeight) => (
          !user.isLoggedIn ? (
            <EmptySchedule 
              style={{ height: containerHeight }}
              title="Log in to make a schedule."
              text="You’ll be able to save sessions to your schedule to view later."
            >
              <F8Button caption="Log in with Facebook" onPress={onLoginPress} />
            </EmptySchedule>
          ) : (
            <EmptySchedule 
              style={{ height: containerHeight }}
              text={`You haven’t added any Day ${day} sessions yet.`}
            >
              <F8Button 
                theme="bordered" 
                caption={`See the day ${day} schedule`} 
                onPress={onJumpToSchedule} 
              />
            </EmptySchedule>
          )
        )}
      />
    );
  };

  return (
    <ListContainer
      title="MY F8"
      headerBackgroundColor={F8Colors.pink}
      selectedSegment={navigation.day - 1}
      onSegmentChange={(idx) => dispatch({ type: 'SWITCH_DAY', day: idx + 1 })}
      rightItem={user.isLoggedIn ? {
        title: "Settings",
        onPress: onSettingsPress
      } : undefined}
    >
      {renderSessions(1)}
      {renderSessions(2)}
      <FriendsListView 
        title="Friends" 
        onSelectFriend={onSelectFriend} 
        onLoginPress={onLoginPress}
      />
    </ListContainer>
  );
};

export default MyScheduleView;
