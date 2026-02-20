import React, { useState } from 'react';
import {
    SafeAreaView,
    ScrollView,
    StyleSheet,
    View,
    StatusBar,
    TouchableOpacity,
} from 'react-native';
import { ExpensifyHeader } from './components/ExpensifyHeader';
import { ExpensifyCard } from './components/ExpensifyCard';
import { ExpensifyText } from './components/ExpensifyText';
import { theme } from './theme';

const SESSIONS = [
    {
        id: '1',
        title: 'React Native for OpenHarmony',
        description: 'Deep dive into the architecture of RNOH and how it bridges the gap between React and ArkUI.',
        time: '10:00 AM - 11:00 AM',
        location: 'Hall A',
    },
    {
        id: '2',
        title: 'Building High-Performance UIs',
        description: 'Best practices for optimizing your React Native components for smooth 60 FPS performance on smart devices.',
        time: '11:30 AM - 12:30 PM',
        location: 'Hall B',
    },
    {
        id: '3',
        title: 'The Future of Oniro',
        description: 'An overview of the Oniro project and its roadmap for the next two years.',
        time: '2:00 PM - 3:00 PM',
        location: 'Main Stage',
    },
    {
        id: '4',
        title: 'Cross-Platform State Management',
        description: 'Comparing Redux, MobX, and Jotai for large-scale cross-platform applications.',
        time: '3:30 PM - 4:30 PM',
        location: 'Workshop Room 1',
    },
];

const F8DemoApp = () => {
    const [activeTab, setActiveTab] = useState('Schedule');

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="light-content" backgroundColor={theme.highlightBG} />
            <ExpensifyHeader title="F8 - OpenHarmony 2026" />
            
            <View style={styles.tabBar}>
                {['Schedule', 'My F8', 'Maps', 'Info'].map((tab) => (
                    <TouchableOpacity 
                        key={tab} 
                        onPress={() => setActiveTab(tab)}
                        style={[styles.tabItem, activeTab === tab && styles.activeTabItem]}
                    >
                        <ExpensifyText 
                            style={[styles.tabText, activeTab === tab && styles.activeTabText]}
                            supporting={activeTab !== tab}
                        >
                            {tab}
                        </ExpensifyText>
                    </TouchableOpacity>
                ))}
            </View>

            <ScrollView contentContainerStyle={styles.scrollContent}>
                <ExpensifyText style={styles.sectionTitle}>
                    {activeTab === 'Schedule' ? 'Friday, Feb 20' : activeTab}
                </ExpensifyText>

                {activeTab === 'Schedule' ? (
                    SESSIONS.map((session) => (
                        <ExpensifyCard 
                            key={session.id}
                            title={session.title}
                            description={`${session.time} • ${session.location}

${session.description}`}
                            onPress={() => console.log('Pressed session', session.id)}
                        />
                    ))
                ) : (
                    <View style={styles.emptyState}>
                        <ExpensifyText supporting>
                            This is a demo of the {activeTab} screen.
                        </ExpensifyText>
                    </View>
                )}
            </ScrollView>

            <View style={styles.bottomNav}>
                <ExpensifyText style={styles.footerText}>
                    Reproducing F8 Demo for RNOH
                </ExpensifyText>
            </View>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: theme.appBG,
    },
    tabBar: {
        flexDirection: 'row',
        backgroundColor: theme.highlightBG,
        borderBottomWidth: 1,
        borderBottomColor: theme.border,
    },
    tabItem: {
        flex: 1,
        paddingVertical: 12,
        alignItems: 'center',
    },
    activeTabItem: {
        borderBottomWidth: 2,
        borderBottomColor: theme.link,
    },
    tabText: {
        fontSize: 14,
        fontWeight: '600',
    },
    activeTabText: {
        color: theme.link,
    },
    scrollContent: {
        padding: 20,
    },
    sectionTitle: {
        fontSize: 22,
        fontWeight: 'bold',
        marginBottom: 20,
        color: theme.text,
    },
    emptyState: {
        padding: 40,
        alignItems: 'center',
        justifyContent: 'center',
    },
    bottomNav: {
        padding: 16,
        borderTopWidth: 1,
        borderTopColor: theme.border,
        backgroundColor: theme.highlightBG,
        alignItems: 'center',
    },
    footerText: {
        fontSize: 12,
        color: theme.textSupporting,
    },
});

export default F8DemoApp;
