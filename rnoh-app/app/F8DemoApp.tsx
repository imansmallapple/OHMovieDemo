import React, { useState } from 'react';
import {
    ScrollView,
    StyleSheet,
    View,
    StatusBar,
    TouchableOpacity,
} from 'react-native';
import { Provider, useSelector, useDispatch } from 'react-redux';
import { store } from './store/index'; // Explicitly target index.ts
import F8Header from './common/F8Header';
import F8Colors from './common/F8Colors';
import { Text, Heading2, Paragraph, Heading3 } from './common/F8Text';
import F8Button from './common/F8Button';
import LoginScreen from './screens/LoginScreen';
import { logOut } from './store/actions/login';

// PROPER MOCK for SafeAreaProvider to avoid native module errors
const SafeAreaProvider = ({ children }: any) => <View style={{ flex: 1 }}>{children}</View>;

const SESSIONS = [
    {
        id: '1',
        title: 'React Native for OpenHarmony',
        time: '10:00 AM',
        location: 'Hall A',
        topic: 'Architecture',
    },
    {
        id: '2',
        title: 'Building High-Performance UIs',
        time: '11:30 AM',
        location: 'Hall B',
        topic: 'Optimization',
    },
    {
        id: '3',
        title: 'The Future of Oniro',
        time: '2:00 PM',
        location: 'Main Stage',
        topic: 'Roadmap',
    },
];

const MainContent = () => {
    const [activeTab, setActiveTab] = useState('schedule');
    const user = useSelector((state: any) => state.user);
    const dispatch = useDispatch();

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
                    SESSIONS.map((session, index) => (
                        <View key={session.id} style={styles.sessionRow}>
                            <View style={styles.timeColumn}>
                                <Text style={styles.timeText}>{session.time}</Text>
                                <View style={[styles.topicDot, { backgroundColor: F8Colors.colorForTopic(3, index) }]} />
                            </View>
                            <View style={styles.contentColumn}>
                                <Heading3 style={styles.sessionTitle}>{session.title}</Heading3>
                                <Text style={styles.locationText}>{session.location.toUpperCase()} • {session.topic.toUpperCase()}</Text>
                            </View>
                        </View>
                    ))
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
        padding: 20,
    },
    sectionTitle: {
        marginBottom: 24,
        color: F8Colors.sapphire,
    },
    sessionRow: {
        flexDirection: 'row',
        marginBottom: 32,
    },
    timeColumn: {
        width: 70,
        alignItems: 'center',
    },
    timeText: {
        fontSize: 14,
        color: F8Colors.lightText,
        marginBottom: 8,
    },
    topicDot: {
        width: 10,
        height: 10,
        borderRadius: 5,
    },
    contentColumn: {
        flex: 1,
        paddingLeft: 10,
    },
    sessionTitle: {
        marginBottom: 4,
    },
    locationText: {
        fontSize: 12,
        color: F8Colors.lightText,
        fontWeight: 'bold',
    },
    emptyState: {
        padding: 40,
        alignItems: 'center',
    },
});

export default F8DemoApp;
