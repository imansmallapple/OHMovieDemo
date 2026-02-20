/**
 * Copyright 2016 Facebook, Inc.
 *
 * You are hereby granted a non-exclusive, worldwide, royalty-free license to
 * use, copy, modify, and distribute this software in source code or binary
 * form for use in connection with the web services and APIs provided by
 * Facebook.
 */

import React, { useState } from "react";
import {
  View,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Share,
  Alert,
} from "react-native";
import { useSelector, useDispatch } from "react-redux";
import { Session } from "../../store/reducers/sessions";
import { formatDuration } from "./formatTime";
import F8Colors from "../../common/F8Colors";
import { Text, Heading2, Heading4, Paragraph } from "../../common/F8Text";
import F8Header from "../../common/F8Header";
import F8Button from "../../common/F8Button";

import RatingScreen from "../../screens/RatingScreen";

interface SessionDetailsProps {
  session: Session;
  onBack: () => void;
}

const SessionDetails = ({ session, onBack }: SessionDetailsProps) => {
  const dispatch = useDispatch();
  const [isRatingVisible, setIsRatingVisible] = useState(false);
  const isAdded = useSelector((state: any) => !!state.schedule[session.id]);

  const toggleSchedule = () => {
    if (isAdded) {
      dispatch({ type: "SESSION_REMOVED", id: session.id });
    } else {
      dispatch({ type: "SESSION_ADDED", id: session.id });
    }
  };

  const shareSession = async () => {
    try {
      await Share.share({
        title: session.title,
        message: `Check out "${session.title}" at F8 OpenHarmony!`,
        url: 'https://f8.com', // Placeholder URL
      });
    } catch (error: any) {
      Alert.alert(error.message);
    }
  };

  const locationColor = F8Colors.colorForLocation(session.location);

  return (
    <View style={styles.container}>
      <F8Header 
        title="SESSION DETAILS"
        navItem={{
          back: true,
          onPress: onBack
        }}
      />
      
      <ScrollView contentContainerStyle={styles.contentContainer}>
        <Text style={[styles.location, { color: locationColor }]}>
          {(session.location || '').toUpperCase()}
          <Text style={styles.time}>
            {session.location && " - "}
            {formatDuration(session.startTime, session.endTime).toUpperCase()}
          </Text>
        </Text>

        <Heading2 style={styles.title}>{session.title}</Heading2>
        
        <Paragraph style={styles.description}>
          {session.description}
        </Paragraph>

        {session.speakers && session.speakers.length > 0 && (
          <View style={styles.section}>
            <Heading4 style={styles.sectionTitle}>HOSTED BY</Heading4>
            {session.speakers.map(speaker => (
              <View key={speaker.id} style={styles.speakerRow}>
                <View style={styles.speakerInfo}>
                  <Text style={styles.speakerName}>{speaker.name}</Text>
                  <Text style={styles.speakerTitle}>{speaker.title}</Text>
                </View>
              </View>
            ))}
          </View>
        )}

        <TouchableOpacity 
          style={styles.rateButton}
          onPress={() => setIsRatingVisible(true)}
        >
          <Text style={styles.rateButtonText}>Rate this session</Text>
        </TouchableOpacity>
      </ScrollView>

      <View style={styles.actions}>
        <View style={styles.buttonRow}>
          <F8Button 
            style={styles.actionButton}
            theme="bordered"
            caption="Share"
            onPress={shareSession}
          />
          <View style={{ width: 10 }} />
          <F8Button 
            style={styles.actionButton}
            theme={isAdded ? "bordered-pink" : "pink"}
            caption={isAdded ? "Remove" : "Add"}
            onPress={toggleSchedule}
          />
        </View>
      </View>

      <RatingScreen
        visible={isRatingVisible}
        session={session}
        onClose={() => setIsRatingVisible(false)}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
  },
  contentContainer: {
    padding: 20,
    paddingBottom: 100,
  },
  location: {
    fontSize: 13,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  time: {
    color: F8Colors.tangaroa,
  },
  title: {
    marginBottom: 20,
    color: F8Colors.blue,
  },
  description: {
    lineHeight: 24,
    color: F8Colors.tangaroa,
  },
  section: {
    marginTop: 30,
    borderTopWidth: 1,
    borderTopColor: F8Colors.colorWithAlpha('black', 0.1),
    paddingTop: 20,
  },
  sectionTitle: {
    marginBottom: 15,
    color: F8Colors.lightText,
  },
  speakerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  speakerInfo: {
    flex: 1,
  },
  speakerName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: F8Colors.tangaroa,
  },
  speakerTitle: {
    fontSize: 14,
    color: F8Colors.lightText,
  },
  rateButton: {
    marginTop: 30,
    paddingVertical: 15,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: F8Colors.colorWithAlpha('black', 0.1),
    alignItems: 'center',
  },
  rateButtonText: {
    color: F8Colors.blue,
    fontSize: 16,
    fontWeight: '500',
  },
  actions: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    padding: 20,
    backgroundColor: 'rgba(255,255,255,0.9)',
    borderTopWidth: 1,
    borderTopColor: F8Colors.colorWithAlpha('black', 0.05),
  },
  buttonRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  actionButton: {
    flex: 1,
  }
});

export default SessionDetails;
