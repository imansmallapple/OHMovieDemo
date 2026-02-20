/**
 * Copyright 2016 Facebook, Inc.
 *
 * You are hereby granted a non-exclusive, worldwide, royalty-free license to
 * use, copy, modify, and distribute this software in source code or binary
 * form for use in connection with the web services and APIs provided by
 * Facebook.
 */

import React from 'react';
import { View, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../store';
import { Tab } from '../store/reducers/navigation';
import F8Colors from '../common/F8Colors';
import { Text } from '../common/F8Text';

import GeneralScheduleView from './schedule/GeneralScheduleView';
import MyScheduleView from './schedule/MyScheduleView';
import F8VideosView from './videos/VideosScreen';
import F8MapView from './maps/F8MapView';
import F8InfoView from './info/F8InfoView';

interface Props {
  onSelectSession: (s: any) => void;
  onSelectVideo: (v: any) => void;
  onFilterPress: () => void;
  onSettingsPress: () => void;
}

const F8TabsView = (props: Props) => {
  const activeTab = useSelector((state: RootState) => state.navigation.tab);
  const dispatch = useDispatch();

  const onTabSelect = (tab: Tab) => {
    dispatch({ type: 'SWITCH_TAB', tab });
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'schedule':
        return <GeneralScheduleView onSelectSession={props.onSelectSession} onFilterPress={props.onFilterPress} />;
      case 'my-f8':
        return (
          <MyScheduleView 
            onSelectSession={props.onSelectSession} 
            onSelectFriend={(f) => console.log('Friend selected:', f)} // To be implemented
            onJumpToSchedule={() => onTabSelect('schedule')} 
            onLoginPress={() => dispatch({ type: 'LOGGED_OUT' })}
            onSettingsPress={props.onSettingsPress}
          />
        );
      case 'videos':
        return <F8VideosView onSelectVideo={props.onSelectVideo} />;
      case 'map':
        return <F8MapView />;
      case 'info':
        return <F8InfoView />;
      default:
        return null;
    }
  };

  const tabs: { id: Tab; label: string }[] = [
    { id: 'schedule', label: 'Schedule' },
    { id: 'my-f8', label: 'My F8' },
    { id: 'videos', label: 'Videos' },
    { id: 'map', label: 'Maps' },
    { id: 'info', label: 'Info' },
  ];

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        {renderContent()}
      </View>
      <View style={styles.tabBar}>
        {tabs.map((tab) => (
          <TouchableOpacity 
            key={tab.id} 
            onPress={() => onTabSelect(tab.id)}
            style={[styles.tabItem, activeTab === tab.id && styles.activeTabItem]}
          >
            <Text style={[styles.tabText, activeTab === tab.id && styles.activeTabText]}>
              {tab.label.toUpperCase()}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
  },
  tabBar: {
    flexDirection: 'row',
    backgroundColor: F8Colors.white,
    borderTopWidth: 1,
    borderTopColor: F8Colors.colorWithAlpha('black', 0.1),
    paddingBottom: 5,
  },
  tabItem: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    borderTopWidth: 3,
    borderTopColor: 'transparent',
  },
  activeTabItem: {
    borderTopColor: F8Colors.blue,
  },
  tabText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: F8Colors.colorWithAlpha('sapphire', 0.6),
  },
  activeTabText: {
    color: F8Colors.blue,
  },
});

export default F8TabsView;
