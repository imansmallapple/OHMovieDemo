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
  ScrollView,
  View,
  StyleSheet,
  Image,
  TouchableOpacity,
  Dimensions,
} from "react-native";
import { useSelector } from "react-redux";
import { RootState } from "../../store";
import F8Colors from "../../common/F8Colors";
import { Text, Heading3, Paragraph } from "../../common/F8Text";
import { Video } from "../../store/reducers/videos";

const WINDOW_WIDTH = Dimensions.get("window").width;

interface VideoCellProps {
  video: Video;
  onPress: (video: Video) => void;
}

const VideoCell = ({ video, onPress }: VideoCellProps) => {
  return (
    <TouchableOpacity style={styles.cell} onPress={() => onPress(video)}>
      <Image source={{ uri: video.image }} style={styles.thumbnail} />
      <View style={styles.cellContent}>
        <Text style={styles.year}>{video.year} • {video.length}</Text>
        <Heading3 style={styles.videoTitle} numberOfLines={2}>{video.title}</Heading3>
        <Paragraph style={styles.videoDesc} numberOfLines={2}>{video.description}</Paragraph>
      </View>
    </TouchableOpacity>
  );
};

const VideosScreen = ({ onSelectVideo }: { onSelectVideo: (v: Video) => void }) => {
  const videos = useSelector((state: RootState) => state.videos);

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.sectionHeader}>
        <Heading3 style={styles.sectionTitle}>FEATURED VIDEOS</Heading3>
      </View>
      {videos.map((video) => (
        <VideoCell 
          key={video.id} 
          video={video} 
          onPress={onSelectVideo} 
        />
      ))}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingBottom: 40,
  },
  sectionHeader: {
    padding: 20,
    backgroundColor: F8Colors.white,
  },
  sectionTitle: {
    fontSize: 12,
    color: F8Colors.lightText,
    letterSpacing: 1,
  },
  cell: {
    flexDirection: 'row',
    padding: 15,
    backgroundColor: 'white',
    borderBottomWidth: 1,
    borderBottomColor: F8Colors.colorWithAlpha('black', 0.05),
  },
  thumbnail: {
    width: 120,
    height: 80,
    borderRadius: 4,
    backgroundColor: '#EEEEEE',
  },
  cellContent: {
    flex: 1,
    marginLeft: 15,
  },
  year: {
    fontSize: 11,
    color: F8Colors.lightText,
    marginBottom: 4,
  },
  videoTitle: {
    fontSize: 16,
    color: F8Colors.blue,
    marginBottom: 4,
  },
  videoDesc: {
    fontSize: 13,
    lineHeight: 18,
    color: F8Colors.tangaroa,
  }
});

export default VideosScreen;
