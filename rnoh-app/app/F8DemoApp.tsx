/**
 * Copyright 2016 Facebook, Inc.
 *
 * You are hereby granted a non-exclusive, worldwide, royalty-free license to
 * use, copy, modify, and distribute this software in source code or binary
 * form for use in connection with the web services and APIs provided by
 * Facebook.
 */

import React, { useState, useEffect } from 'react';
import {
    ScrollView,
    StyleSheet,
    View,
    StatusBar,
    TouchableOpacity,
} from 'react-native';
import { Provider, useSelector, useDispatch } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import { store, persistor, RootState, AppDispatch } from './store/index';
import F8Header from './common/F8Header';
import F8Colors from './common/F8Colors';
import { Text, Heading2, Paragraph } from './common/F8Text';
import F8Button from './common/F8Button';
import LoginScreen from './screens/LoginScreen';
import { logOut } from './store/actions/login';
import { loadSessions } from './store/actions/sessions';
import { SessionCell } from './tabs/schedule/SessionCell';
import SessionDetails from './tabs/schedule/SessionDetails';
import EmptySchedule from './tabs/schedule/EmptySchedule';
import F8InfoView from './tabs/info/F8InfoView';
import F8MapView from './tabs/maps/F8MapView';
import FilterScreen from './screens/FilterScreen';
import SettingsScreen from './screens/SettingsScreen';
import VideosScreen from './tabs/videos/VideosScreen';
import VideoPlayerScreen from './tabs/videos/VideoPlayerScreen';
import { Session } from './store/reducers/sessions';
import { Video } from './store/reducers/videos';

const SafeAreaProvider = ({ children }: any) => <View style={{ flex: 1 }}>{children}</View>;

const MainContent = () => {
    const [activeTab, setActiveTab] = useState('schedule');
    const [selectedDay, setSelectedDay] = useState(1);
    const [selectedSession, setSelectedSession] = useState<Session | null>(null);
    const [selectedVideo, setSelectedVideo] = useState<Video | null>(null);
    const [isFilterVisible, setIsFilterVisible] = useState(false);
    const [isSettingsVisible, setIsSettingsVisible] = useState(false);
    const user = useSelector((state: RootState) => state.user);
    const sessions = useSelector((state: RootState) => state.sessions) || [];
    const schedule = useSelector((state: RootState) => state.schedule) || {};
    const filter = useSelector((state: RootState) => state.filter) || {};
    const dispatch = useDispatch<AppDispatch>();

    useEffect(() => {
        dispatch(loadSessions());
    }, [dispatch]);

    let filteredSessions = sessions.filter(s => {
        const matchesDay = s.day === (activeTab === 'schedule' ? selectedDay : 2);
        const matchesTopic = filter[s.topic] !== false; // Default to true if topic not in filter list
        return matchesDay && matchesTopic;
    });

    if (activeTab === 'my-f8') {
        filteredSessions = sessions.filter(s => schedule[s.id]);
    }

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

    const renderHeader = () => {
        let title = "F8 OPENHARMONY";
        let bgColor = F8Colors.blue;
        
        if (activeTab === 'map') {
            title = "MAP";
            bgColor = F8Colors.purple;
        } else if (activeTab === 'info') {
            title = "INFORMATION";
            bgColor = F8Colors.salmon;
        } else if (activeTab === 'my-f8') {
            title = "MY F8";
            bgColor = F8Colors.pink;
        } else if (activeTab === 'videos') {
            title = "VIDEOS";
            bgColor = F8Colors.tangaroa;
        }

        return (
            <F8Header 
                title={title}
                backgroundColor={bgColor}
                rightItem={activeTab === 'schedule' ? {
                    title: "Filter",
                    onPress: () => setIsFilterVisible(true)
                } : activeTab === 'my-f8' ? {
                    title: "Settings",
                    onPress: () => setIsSettingsVisible(true)
                } : undefined}
            />
        );
    };

    const renderTabContent = () => {
        if (activeTab === 'map') {
            return <F8MapView />;
        }
        if (activeTab === 'info') {
            return <F8InfoView />;
        }
        if (activeTab === 'videos') {
            return <VideosScreen onSelectVideo={(v) => setSelectedVideo(v)} />;
        }

        return (
            <ScrollView contentContainerStyle={styles.scrollContent}>
                {activeTab === 'schedule' && (
                    <View style={styles.dayPicker}>
                        {[
                            { id: 1, label: 'Day 1' },
                            { id: 2, label: 'Day 2' }
                        ].map((day) => (
                            <TouchableOpacity 
                                key={day.id} 
                                onPress={() => setSelectedDay(day.id)}
                                style={[styles.dayItem, selectedDay === day.id && styles.activeDayItem]}
                            >
                                <Text style={[styles.dayText, selectedDay === day.id && styles.activeDayText]}>
                                    {day.label.toUpperCase()}
                                </Text>
                            </TouchableOpacity>
                        ))}
                    </View>
                )}

                <Heading2 style={styles.sectionTitle}>
                    {activeTab === 'schedule' ? (selectedDay === 1 ? 'FRIDAY, FEBRUARY 20' : 'SATURDAY, FEBRUARY 21') : 'MY F8'}
                </Heading2>

                {activeTab === 'schedule' ? (
                    filteredSessions.length > 0 ? (
                        filteredSessions.map((session) => (
                            <SessionCell 
                                key={session.id}
                                session={session}
                                onPress={() => setSelectedSession(session)}
                            />
                        ))
                    ) : (
                        <View style={styles.emptyState}>
                            <Paragraph>No sessions found for this day.</Paragraph>
                        </View>
                    )
                ) : (
                    !user.isLoggedIn ? (
                        <EmptySchedule 
                            title="Log in to make a schedule."
                            text="You’ll be able to save sessions to your schedule to view later."
                        >
                            <F8Button 
                                caption="Log in with Facebook" 
                                onPress={() => {}}
                            />
                        </EmptySchedule>
                    ) : filteredSessions.length > 0 ? (
                        filteredSessions.map((session) => (
                            <SessionCell 
                                key={session.id}
                                session={session}
                                onPress={() => setSelectedSession(session)}
                            />
                        ))
                    ) : (
                        <EmptySchedule text="You haven’t added any sessions yet.">
                            <F8Button 
                                theme="bordered"
                                caption="See the schedule" 
                                onPress={() => setActiveTab('schedule')}
                            />
                        </EmptySchedule>
                    )
                )}
            </ScrollView>
        );
    };

    return (
        <View style={styles.container}>
            <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />
            {renderHeader()}
            <View style={styles.tabBar}>
                {[
                    { id: 'schedule', label: 'Schedule' },
                    { id: 'my-f8', label: 'My F8' },
                    { id: 'videos', label: 'Videos' },
                    { id: 'map', label: 'Maps' },
                    { id: 'info', label: 'Info' }
                ].map((tab) => (
                    <TouchableOpacity 
                        key={tab.id} 
                        onPress={() => setActiveTab(tab.id)}
                        style={[styles.tabItem, activeTab === tab.id && styles.activeTabItem]}
                    >
                        <Text style={[styles.tabText, activeTab === tab.id && styles.activeTabText]}>
                            {tab.label.toUpperCase()}
                        </Text>
                    </TouchableOpacity>
                ))}
            </View>
            <View style={{ flex: 1 }}>
                {renderTabContent()}
            </View>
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
        backgroundColor: F8Colors.white,
    },
    tabBar: {
        flexDirection: 'row',
        backgroundColor: F8Colors.blue,
        paddingHorizontal: 8,
    },
    tabItem: {
        flex: 1,
        paddingVertical: 12,
        alignItems: 'center',
        borderBottomWidth: 3,
        borderBottomColor: 'transparent',
    },
    activeTabItem: {
        borderBottomColor: F8Colors.yellow,
    },
    tabText: {
        fontSize: 12,
        fontWeight: 'bold',
        color: F8Colors.colorWithAlpha('white', 0.7),
    },
    activeTabText: {
        color: F8Colors.white,
    },
    scrollContent: {
        paddingVertical: 20,
    },
    sectionTitle: {
        paddingHorizontal: 20,
        marginBottom: 24,
        color: F8Colors.sapphire,
    },
    emptyState: {
        padding: 40,
        alignItems: 'center',
    },
    dayPicker: {
        flexDirection: 'row',
        backgroundColor: '#F4F4F4',
        marginHorizontal: 20,
        marginVertical: 15,
        borderRadius: 8,
        padding: 4,
    },
    dayItem: {
        flex: 1,
        paddingVertical: 10,
        alignItems: 'center',
        borderRadius: 6,
    },
    activeDayItem: {
        backgroundColor: 'white',
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 2,
    },
    dayText: {
        fontSize: 12,
        fontWeight: 'bold',
        color: F8Colors.lightText,
    },
    activeDayText: {
        color: F8Colors.blue,
    },
});

export default F8DemoApp;
