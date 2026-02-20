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
import { store, RootState, AppDispatch } from './store/index';
import F8Header from './common/F8Header';
import F8Colors from './common/F8Colors';
import { Text, Heading2, Paragraph } from './common/F8Text';
import F8Button from './common/F8Button';
import LoginScreen from './screens/LoginScreen';
import { logOut } from './store/actions/login';
import { loadSessions } from './store/actions/sessions';
import { SessionCell } from './tabs/schedule/SessionCell';
import SessionDetails from './tabs/schedule/SessionDetails';
import F8InfoView from './tabs/info/F8InfoView';
import F8MapView from './tabs/maps/F8MapView';
import { Session } from './store/reducers/sessions';

// PROPER MOCK for SafeAreaProvider to avoid native module errors
const SafeAreaProvider = ({ children }: any) => <View style={{ flex: 1 }}>{children}</View>;

const MainContent = () => {
    const [activeTab, setActiveTab] = useState('schedule');
    const [selectedSession, setSelectedSession] = useState<Session | null>(null);
    const user = useSelector((state: RootState) => state.user);
    const sessions = useSelector((state: RootState) => state.sessions);
    const dispatch = useDispatch<AppDispatch>();

    useEffect(() => {
        dispatch(loadSessions());
    }, [dispatch]);

    const filteredSessions = sessions.filter(s => s.day === (activeTab === 'schedule' ? 1 : 2));

    // Simple routing within MainContent
    if (selectedSession) {
        return (
            <SessionDetails 
                session={selectedSession} 
                onBack={() => setSelectedSession(null)} 
            />
        );
    }

    if (activeTab === 'map') {
        return (
            <View style={styles.container}>
                <F8MapView />
                <View style={styles.tabBar}>
                    {[
                        { id: 'schedule', label: 'Schedule' },
                        { id: 'my-f8', label: 'My F8' },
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
            </View>
        );
    }

    if (activeTab === 'info') {
        return (
            <View style={styles.container}>
                <F8InfoView />
                <View style={styles.tabBar}>
                    {[
                        { id: 'schedule', label: 'Schedule' },
                        { id: 'my-f8', label: 'My F8' },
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
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />
            
            <F8Header 
                title="F8 OPENHARMONY"
                rightItem={{
                    title: "Log Out",
                    onPress: () => dispatch(logOut())
                }}
            />
            
            <View style={styles.tabBar}>
                {[
                    { id: 'schedule', label: 'Schedule' },
                    { id: 'my-f8', label: 'My F8' },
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

            <ScrollView contentContainerStyle={styles.scrollContent}>
                <Heading2 style={styles.sectionTitle}>
                    {activeTab === 'schedule' ? 'FRIDAY, FEBRUARY 20' : activeTab.toUpperCase()}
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
                    <View style={styles.emptyState}>
                        <Paragraph style={{ textAlign: 'center' }}>
                            Welcome {user.name || 'Visitor'}! This is the {activeTab} screen.
                        </Paragraph>
                        <F8Button 
                            style={{ marginTop: 20 }}
                            caption="Back to Schedule" 
                            onPress={() => setActiveTab('schedule')}
                        />
                    </View>
                )}
            </ScrollView>
        </View>
    );
};

const AppNavigator = () => {
    const user = useSelector((state: any) => state.user);
    
    if (!user.isLoggedIn && !user.hasSkippedLogin) {
        return <LoginScreen />;
    }

    return <MainContent />;
};

const F8DemoApp = () => (
    <Provider store={store}>
        <SafeAreaProvider>
            <AppNavigator />
        </SafeAreaProvider>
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
});

export default F8DemoApp;
