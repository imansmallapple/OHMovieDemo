/**
 * Copyright 2016 Facebook, Inc.
 *
 * You are hereby granted a non-exclusive, worldwide, royalty-free license to
 * use, copy, modify, and distribute this software in source code or binary
 * form for use in connection with the web services and APIs provided by
 * Facebook.
 */

import React from "react";
import {
  View,
  StyleSheet,
  Image,
  TouchableOpacity,
  ScrollView,
  Dimensions,
  Linking,
  Alert,
} from "react-native";
import F8Colors from "../../common/F8Colors";
import { Text, Heading2, Paragraph } from "../../common/F8Text";
import F8Header from "../../common/F8Header";
import { Video } from "../../store/reducers/videos";

const WINDOW_WIDTH = Dimensions.get("window").width;

interface Props {
  video: Video;
  onBack: () => void;
}

const VideoPlayerScreen = ({ video, onBack }: Props) => {
  const handlePlay = () => {
    Linking.canOpenURL(video.source).then(supported => {
      if (supported) {
        Linking.openURL(video.source);
      } else {
        Alert.alert("Error", "Cannot open video URL: " + video.source);
      }
    });
  };

  return (
    <View style={styles.container}>
      <F8Header 
        title="VIDEO"
        backgroundColor={F8Colors.tangaroa}
        navItem={{
          back: true,
          onPress: onBack,
        }}
      />
      
      <View style={styles.playerPlaceholder}>
        <Image source={{ uri: video.image }} style={styles.poster} />
        <TouchableOpacity style={styles.playButton} onPress={handlePlay}>
          <View style={styles.playIcon}>
            <Text style={styles.playArrow}>▶</Text>
          </View>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content}>
        <Heading2 style={styles.title}>{video.title}</Heading2>
        <Text style={styles.info}>{video.year} • {video.length}</Text>
        <Paragraph style={styles.description}>
          {video.description}
        </Paragraph>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
  },
  playerPlaceholder: {
    width: WINDOW_WIDTH,
    height: WINDOW_WIDTH * (9/16),
    backgroundColor: 'black',
    justifyContent: 'center',
    alignItems: 'center',
  },
  poster: {
    ...StyleSheet.absoluteFillObject,
    opacity: 0.6,
  },
  playButton: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'white',
  },
  playIcon: {
    marginLeft: 5,
  },
  playArrow: {
    color: 'white',
    fontSize: 40,
  },
  content: {
    flex: 1,
    padding: 20,
  },
  title: {
    color: F8Colors.blue,
    marginBottom: 10,
  },
  info: {
    fontSize: 14,
    color: F8Colors.lightText,
    marginBottom: 20,
  },
  description: {
    lineHeight: 24,
    color: F8Colors.tangaroa,
  }
});

export default VideoPlayerScreen;
