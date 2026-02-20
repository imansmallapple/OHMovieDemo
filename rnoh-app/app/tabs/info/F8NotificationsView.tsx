/**
 * Copyright 2016 Facebook, Inc.
 *
 * You are hereby granted a non-exclusive, worldwide, royalty-free license to
 * use, copy, modify, and distribute this software in source code or binary
 * form for use in connection with the web services and APIs provided by
 * Facebook.
 */

import React from "react";
import { View, StyleSheet } from "react-native";
import { useSelector } from "react-redux";
import { RootState } from "../../store";
import NotificationCell from "./NotificationCell";
import { Heading3 } from "../../common/F8Text";
import F8Colors from "../../common/F8Colors";

const F8NotificationsView = () => {
  const notifications = useSelector((state: RootState) => [
    ...state.notifications.server,
    ...state.notifications.push
  ]).sort((a, b) => b.time - a.time);

  if (notifications.length === 0) {
    return null;
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Heading3 style={styles.title}>NOTIFICATIONS</Heading3>
      </View>
      {notifications.map((notification, idx) => (
        <NotificationCell
          key={notification.id}
          notification={notification}
          isFirst={idx === 0}
        />
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginTop: 20,
    backgroundColor: 'white',
  },
  header: {
    paddingHorizontal: 20,
    marginBottom: 10,
  },
  title: {
    fontSize: 12,
    color: F8Colors.lightText,
    letterSpacing: 1,
  }
});

export default F8NotificationsView;
