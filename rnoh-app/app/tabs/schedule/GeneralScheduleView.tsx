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
import F8Colors from '../../common/F8Colors';
import { Session } from '../../store/reducers/sessions';

interface Props {
  onSelectSession: (session: Session) => void;
  onFilterPress: () => void;
}

const GeneralScheduleView = ({ onSelectSession, onFilterPress }: Props) => {
  const sessions = useSelector((state: RootState) => state.sessions);
  const filter = useSelector((state: RootState) => state.filter);
  const navigation = useSelector((state: RootState) => state.navigation);
  const dispatch = useDispatch();

  const renderContent = (day: number) => {
    const filteredData = sessions.filter(s => {
      const matchesDay = s.day === day;
      const matchesTopic = filter[s.topic] !== false;
      return matchesDay && matchesTopic;
    });

    return (
      <PureListView
        title={`Day ${day}`}
        data={filteredData}
        renderItem={({ item }) => (
          <SessionCell 
            session={item} 
            onPress={() => onSelectSession(item)} 
          />
        )}
      />
    );
  };

  return (
    <ListContainer
      title="F8 SCHEDULE"
      headerBackgroundColor={F8Colors.blue}
      selectedSegment={navigation.day - 1}
      onSegmentChange={(idx) => dispatch({ type: 'SWITCH_DAY', day: idx + 1 })}
      rightItem={{
        title: "Filter",
        onPress: onFilterPress
      }}
    >
      {renderContent(1)}
      {renderContent(2)}
    </ListContainer>
  );
};

export default GeneralScheduleView;
