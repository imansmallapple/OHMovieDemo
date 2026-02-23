import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image, StatusBar } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import HomeScreen from './screens/HomeScreen';
import SearchScreen from './screens/SearchScreen';
import SaveScreen from './screens/SaveScreen';
import ProfileScreen from './screens/ProfileScreen';
import { icons } from './constants/icons';

// 自定义简单的底部导航组件
const CustomTabBar = ({ currentTab, onTabPress }: { currentTab: string, onTabPress: (tab: string) => void }) => {
  const tabs = [
    { name: 'Home', icon: icons.home },
    { name: 'Search', icon: icons.search },
    { name: 'Save', icon: icons.save },
    { name: 'Profile', icon: icons.person },
  ];

  return (
    <View style={styles.tabBar}>
      {tabs.map((tab) => (
        <TouchableOpacity 
          key={tab.name} 
          onPress={() => onTabPress(tab.name)}
          style={styles.tabItem}
        >
          <Image 
            source={tab.icon} 
            style={[styles.tabIcon, { tintColor: currentTab === tab.name ? '#FFD700' : '#9CA3AF' }]} 
          />
        </TouchableOpacity>
      ))}
    </View>
  );
};

function App(): JSX.Element {
  const [currentTab, setCurrentTab] = useState('Home');

  const renderScreen = () => {
    switch (currentTab) {
      case 'Home': return <HomeScreen />;
      case 'Search': return <SearchScreen />;
      case 'Save': return <SaveScreen />;
      case 'Profile': return <ProfileScreen />;
      default: return <HomeScreen />;
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#09090E" />
      
      {/* 核心内容区域 */}
      <View style={styles.content}>
        {renderScreen()}
      </View>

      {/* 自定义导航栏 */}
      <CustomTabBar currentTab={currentTab} onTabPress={setCurrentTab} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#09090E',
  },
  content: {
    flex: 1,
  },
  tabBar: {
    flexDirection: 'row',
    height: 70,
    backgroundColor: '#0F0F14',
    borderTopWidth: 1,
    borderTopColor: '#1A1A1A',
    paddingBottom: 20,
  },
  tabItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabIcon: {
    width: 24,
    height: 24,
  },
});

export default App;
