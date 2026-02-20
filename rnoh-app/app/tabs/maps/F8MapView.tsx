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
  Image,
  Dimensions,
  StyleSheet,
  TouchableOpacity,
} from "react-native";
import { useSelector } from "react-redux";
import F8Header from "../../common/F8Header";
import F8Colors from "../../common/F8Colors";
import { Text } from "../../common/F8Text";
import { RootState } from "../../store";

const WINDOW_WIDTH = Dimensions.get("window").width;
const WINDOW_HEIGHT = Dimensions.get("window").height;

const F8MapView = () => {
  const maps = useSelector((state: RootState) => state.maps);
  const [activeMap, setActiveMap] = useState(maps[0]);

  return (
    <View style={styles.container}>
      <F8Header
        title="Map"
        backgroundColor={F8Colors.purple}
      />
      <View style={styles.mapContainer}>
        <Image
          source={{ uri: activeMap.url }}
          style={styles.mapImage}
        />
      </View>
      
      <View style={styles.nav}>
        {maps.map((map) => (
          <TouchableOpacity
            key={map.id}
            onPress={() => setActiveMap(map)}
            style={[
              styles.navBtn,
              activeMap.id === map.id && styles.activeNavBtn
            ]}
          >
            <Text style={[
              styles.navText,
              activeMap.id === map.id && styles.activeNavText
            ]}>
              {map.name.toUpperCase()}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: F8Colors.white,
  },
  mapContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  mapImage: {
    width: WINDOW_WIDTH,
    height: WINDOW_HEIGHT - 200,
    resizeMode: "contain",
  },
  nav: {
    position: "absolute",
    bottom: 20,
    left: 20,
    right: 20,
    flexDirection: 'row',
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    borderRadius: 8,
    padding: 4,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  navBtn: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    borderRadius: 6,
  },
  activeNavBtn: {
    backgroundColor: F8Colors.purple,
  },
  navText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: F8Colors.purple,
  },
  activeNavText: {
    color: F8Colors.white,
  },
});

export default F8MapView;
