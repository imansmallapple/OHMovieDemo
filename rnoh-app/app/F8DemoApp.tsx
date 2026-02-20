/**
 * Copyright 2016 Facebook, Inc.
 *
 * You are hereby granted a non-exclusive, worldwide, royalty-free license to
 * use, copy, modify, and distribute this software in source code or binary
 * form for use in connection with the web services and APIs provided by
 * Facebook.
 */

import React, { useState, useEffect } from 'react';
import { View, StatusBar, StyleSheet } from 'react-native';
import { Provider, useSelector, useDispatch } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import { store, persistor, RootState, AppDispatch } from './store/index';
import { loadSessions } from './store/actions/sessions';

import LoginScreen from './screens/LoginScreen';
import FilterScreen from './screens/FilterScreen';
import SettingsScreen from './screens/SettingsScreen';
import SessionDetails from './tabs/schedule/SessionDetails';
import VideoPlayerScreen from './tabs/videos/VideoPlayerScreen';
import F8TabsView from './tabs/F8TabsView';

import { Session } from './store/reducers/sessions';
import { Video } from './store/reducers/videos';

const SafeAreaProvider = ({ children }: any) => <View style={{ flex: 1 }}>{children}</View>;

const MainContent = () => {
    const [selectedSession, setSelectedSession] = useState<Session | null>(null);
    const [selectedVideo, setSelectedVideo] = useState<Video | null>(null);
    const [isFilterVisible, setIsFilterVisible] = useState(false);
    const [isSettingsVisible, setIsSettingsVisible] = useState(false);
    
    const user = useSelector((state: RootState) => state.user);
    const dispatch = useDispatch<AppDispatch>();

    useEffect(() => {
        dispatch(loadSessions());
    }, [dispatch]);

    // Full-screen route handling
    if (selectedSession) {
        return (
            <SessionDetails 
                session={selectedSession} 
                onBack={() => setSelectedSession(null)} 
            />
        );
    }

    if (selectedVideo) {
        return (
            <VideoPlayerScreen 
                video={selectedVideo} 
                onBack={() => setSelectedVideo(null)} 
            />
        );
    }

    return (
        <View style={styles.container}>
            <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />
            <F8TabsView 
                onSelectSession={setSelectedSession}
                onSelectVideo={setSelectedVideo}
                onFilterPress={() => setIsFilterVisible(true)}
                onSettingsPress={() => setIsSettingsVisible(true)}
            />
            
            <FilterScreen 
                visible={isFilterVisible} 
                onClose={() => setIsFilterVisible(false)} 
            />
            <SettingsScreen
                visible={isSettingsVisible}
                onClose={() => setIsSettingsVisible(false)}
            />
        </View>
    );
};

const AppNavigator = () => {
    const user = useSelector((state: RootState) => state.user);
    if (!user.isLoggedIn && !user.hasSkippedLogin) {
        return <LoginScreen />;
    }
    return <MainContent />;
};

const F8DemoApp = () => (
    <Provider store={store}>
        <PersistGate loading={null} persistor={persistor}>
            <SafeAreaProvider>
                <AppNavigator />
            </SafeAreaProvider>
        </PersistGate>
    </Provider>
);

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
});

export default F8DemoApp;
