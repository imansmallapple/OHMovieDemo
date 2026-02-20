/**
 * Copyright 2016 Facebook, Inc.
 *
 * You are hereby granted a non-exclusive, worldwide, royalty-free license to
 * use, copy, modify, and distribute this software in source code or binary
 * form for use in connection with the web services and APIs provided by
 * Facebook.
 */

import React from "react";
import { View, StyleSheet, TouchableOpacity } from "react-native";
import { Text, Paragraph, Heading3 } from "../../common/F8Text";
import F8Colors from "../../common/F8Colors";
import { Notification } from "../../store/reducers/notifications";

interface Props {
  notification: Notification;
  onPress?: () => void;
  isFirst?: boolean;
}

const NotificationCell = ({ notification, onPress, isFirst }: Props) => {
  const content = (
    <View style={[styles.cell, isFirst && styles.firstCell]}>
      {/* Simple Timeline line */}
      <View style={styles.timelineContainer}>
        <View style={styles.timelineLine} />
        <View style={styles.timelineDot} />
      </View>

      <View style={styles.content}>
        <Text style={styles.time}>
          {new Date(notification.time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }).toUpperCase()}
        </Text>
        <Paragraph style={styles.text}>
          {notification.text}
        </Paragraph>
        
        {notification.urlTitle && (
          <View style={styles.linkContainer}>
            <Heading3 style={styles.linkTitle}>{notification.urlTitle}</Heading3>
            {notification.url && (
                <Text style={styles.url} numberOfLines={1}>
                    {notification.url.replace('https://', '').replace('http://', '')}
                </Text>
            )}
          </View>
        )}
      </View>
    </View>
  );

  if (onPress) {
    return (
      <TouchableOpacity onPress={onPress}>
        {content}
      </TouchableOpacity>
    );
  }

  return content;
};

const styles = StyleSheet.create({
  cell: {
    flexDirection: 'row',
    paddingRight: 20,
    backgroundColor: 'white',
  },
  firstCell: {
    marginTop: 10,
  },
  timelineContainer: {
    width: 50,
    alignItems: 'center',
  },
  timelineLine: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    width: 1,
    backgroundColor: F8Colors.colorWithAlpha('black', 0.1),
  },
  timelineDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: F8Colors.blue,
    marginTop: 16,
  },
  content: {
    flex: 1,
    paddingVertical: 14,
  },
  time: {
    fontSize: 12,
    color: F8Colors.lightText,
    marginBottom: 4,
  },
  text: {
    fontSize: 15,
    lineHeight: 22,
    color: F8Colors.tangaroa,
  },
  linkContainer: {
    marginTop: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: F8Colors.colorWithAlpha('black', 0.1),
    borderRadius: 4,
  },
  linkTitle: {
    fontSize: 14,
    color: F8Colors.blue,
  },
  url: {
    fontSize: 12,
    color: F8Colors.lightText,
    marginTop: 4,
  }
});

export default NotificationCell;
