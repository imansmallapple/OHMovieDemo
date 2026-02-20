/**
 * Copyright 2016 Facebook, Inc.
 *
 * You are hereby granted a non-exclusive, worldwide, royalty-free license to
 * use, copy, modify, and distribute this software in source code or binary
 * form for use in connection with the web services and APIs provided by
 * Facebook.
 */

import React from "react";
import { TouchableOpacity, View, StyleSheet } from "react-native";
import { useSelector } from "react-redux";
import { Session } from "../../store/reducers/sessions";
import { formatTime, formatDuration } from "./formatTime";
import F8Colors from "../../common/F8Colors";
import F8Fonts from "../../common/F8Fonts";
import { Text } from "../../common/F8Text";

const CELL_PADDING_TOP = 8;
const CELL_PADDING_RIGHT = 20;
const CELL_PADDING_BOTTOM = 12;
const CELL_LEFT = 95;

interface SessionCellProps {
  session: Session;
  onPress?: () => void;
  style?: any;
}

export const SessionCell = ({ session, onPress, style }: SessionCellProps) => {
  const isFavorite = useSelector((state: any) => !!state.user.id && !!session.onMySchedule);

  const getFormattedTime = () => {
    return formatDuration(session.startTime, session.endTime);
  };

  return (
    <View style={[styles.cell, style]}>
      <View style={styles.timelineContainer}>
        <Text style={styles.timeText}>{formatTime(session.startTime, true)}</Text>
        <View style={[styles.topicDot, { backgroundColor: F8Colors.colorForLocation(session.location) }]} />
      </View>
      
      <TouchableOpacity 
        activeOpacity={0.75} 
        onPress={onPress}
        disabled={!onPress}
        style={styles.contentContainer}
      >
        <View style={styles.titleSection}>
          <Text numberOfLines={3} style={styles.titleText}>
            {session.title}
          </Text>
        </View>
        <Text numberOfLines={1} style={styles.durationText}>
          <Text style={{ color: F8Colors.colorForLocation(session.location), fontWeight: 'bold' }}>
            {(session.location || 'Hall').toUpperCase()}
          </Text>
          {" - "}
          {getFormattedTime()}
        </Text>
      </TouchableOpacity>

      {isFavorite && (
        <View style={styles.favoriteBadge}>
          <View style={styles.badgeInner} />
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  cell: {
    flexDirection: "row",
    paddingTop: CELL_PADDING_TOP,
    paddingBottom: CELL_PADDING_BOTTOM,
    paddingRight: CELL_PADDING_RIGHT,
    minHeight: 80,
  },
  timelineContainer: {
    width: CELL_LEFT,
    alignItems: "center",
    paddingTop: 4,
  },
  timeText: {
    fontSize: 14,
    color: F8Colors.lightText,
    marginBottom: 4,
  },
  topicDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  contentContainer: {
    flex: 1,
    paddingLeft: 10,
  },
  titleSection: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 4,
  },
  titleText: {
    fontSize: F8Fonts.normalize(17),
    lineHeight: 22,
    color: F8Colors.tangaroa,
    fontWeight: '600',
  },
  durationText: {
    fontSize: 14,
    color: F8Colors.colorWithAlpha("tangaroa", 0.6),
  },
  favoriteBadge: {
    position: "absolute",
    right: 0,
    top: CELL_PADDING_TOP,
    backgroundColor: F8Colors.yellow,
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  badgeInner: {
    flex: 1,
  }
});
