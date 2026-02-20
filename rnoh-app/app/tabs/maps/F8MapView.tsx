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
  Linking,
} from "react-native";
import { useSelector } from "react-redux";
import F8Colors from "../../common/F8Colors";
import { Text } from "../../common/F8Text";
import { RootState } from "../../store";

const WINDOW_WIDTH = Dimensions.get("window").width;

const F8MapView = () => {
  const maps = useSelector((state: RootState) => state.maps) || [];
  const [activeIdx, setActiveIdx] = useState(0);

  const openRealMap = () => {
    const address = "San Jose Convention Center";
    const url = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
    Linking.openURL(url);
  };

  if (maps.length === 0) {
    return (
      <View style={styles.container}>
        <Text style={{ textAlign: 'center', marginTop: 50 }}>No Maps Found</Text>
      </View>
    );
  }

  const activeMap = maps[activeIdx] || maps[0];

  return (
    <View style={styles.container}>
      <View style={styles.mapContent}>
        <Image
          source={{ uri: activeMap.url }}
          style={styles.mapImage}
          key={activeMap.id}
        />
      </View>

      <TouchableOpacity style={styles.floatingBtn} onPress={openRealMap}>
        <Text style={styles.floatingBtnText}>GPS LOCATION</Text>
      </TouchableOpacity>
      
      {/* Floor Switcher - Back to Original Position (Bottom Overlay) */}
      <View style={styles.nav}>
        {maps.map((map, idx) => (
          <TouchableOpacity
            key={map.id}
            onPress={() => setActiveIdx(idx)}
            style={[
              styles.navBtn,
              activeIdx === idx && styles.activeNavBtn
            ]}
          >
            <Text style={[
              styles.navText,
              activeIdx === idx && styles.activeNavText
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
    backgroundColor: '#FFFFFF',
  },
  mapContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  mapImage: {
    width: WINDOW_WIDTH,
    height: '100%',
    resizeMode: "contain",
  },
  nav: {
    position: 'absolute',
    bottom: 30,
    left: 20,
    right: 20,
    flexDirection: 'row',
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    borderRadius: 8,
    padding: 5,
    elevation: 5,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  floatingBtn: {
    position: 'absolute',
    top: 20,
    right: 20,
    backgroundColor: F8Colors.facebookBlue,
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderRadius: 20,
    elevation: 6,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
  floatingBtnText: {
    color: 'white',
    fontSize: 10,
    fontWeight: 'bold',
  },
  navBtn: {
    flex: 1,
    paddingVertical: 10,
    alignItems: 'center',
    borderRadius: 6,
    marginHorizontal: 2,
  },
  activeNavBtn: {
    backgroundColor: F8Colors.purple,
  },
  navText: {
    fontSize: 11,
    fontWeight: 'bold',
    color: F8Colors.purple,
  },
  activeNavText: {
    color: F8Colors.white,
  },
});

export default F8MapView;
