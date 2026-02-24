import React, { useState } from 'react';
import { View, StyleSheet, TouchableOpacity, Image, StatusBar } from 'react-native';
import HomeScreen from './screens/HomeScreen';
import SearchScreen from './screens/SearchScreen';
import SaveScreen from './screens/SaveScreen';
import ProfileScreen from './screens/ProfileScreen';
import MovieDetailsScreen from './screens/MovieDetailsScreen';
import { icons } from './constants/icons';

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
  const [selectedMovieId, setSelectedMovieId] = useState<number | null>(null);
  const [showDetails, setShowDetails] = useState(false);

  const navigateToMovie = (id: number) => {
    setSelectedMovieId(id);
    setShowDetails(true);
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#09090E" />
      
      {/* 基础层：四个主 Tab */}
      <View style={styles.content}>
        <View style={{ flex: 1, display: currentTab === 'Home' ? 'flex' : 'none' }}>
          <HomeScreen onSearchPress={() => setCurrentTab('Search')} onMoviePress={navigateToMovie} />
        </View>
        <View style={{ flex: 1, display: currentTab === 'Search' ? 'flex' : 'none' }}>
          <SearchScreen onMoviePress={navigateToMovie} />
        </View>
        <View style={{ flex: 1, display: currentTab === 'Save' ? 'flex' : 'none' }}>
          <SaveScreen onMoviePress={navigateToMovie} isVisible={currentTab === 'Save' && !showDetails} />
        </View>
        <View style={{ flex: 1, display: currentTab === 'Profile' ? 'flex' : 'none' }}>
          <ProfileScreen />
        </View>
      </View>

      {/* 导航栏：仅在不显示详情时可见 */}
      {!showDetails && (
        <CustomTabBar currentTab={currentTab} onTabPress={setCurrentTab} />
      )}

      {/* 覆盖层：详情页 (保持 Home 状态) */}
      {showDetails && selectedMovieId && (
        <View style={StyleSheet.absoluteFill}>
          <MovieDetailsScreen 
            movieId={selectedMovieId} 
            onBack={() => setShowDetails(false)} 
          />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#09090E' },
  content: { flex: 1 },
  tabBar: { flexDirection: 'row', height: 70, backgroundColor: '#0F0F14', borderTopWidth: 1, borderTopColor: '#1A1A1A', paddingBottom: 20 },
  tabItem: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  tabIcon: { width: 24, height: 24 },
});

export default App;
