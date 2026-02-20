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
  Image,
  Dimensions,
  StyleSheet,
} from "react-native";
import F8Header from "../../common/F8Header";
import F8Colors from "../../common/F8Colors";
import { HorizontalRule } from "../../common/F8Text";
import AboutLocation from "./AboutLocation";

const PADDING_HORIZONTAL = 18;
const WINDOW_WIDTH = Dimensions.get("window").width;

// Use asset:// URIs for RNOH compatibility
const helloWorldLogo = { uri: 'asset://app/images/hello-world.png' };

const F8InfoView = () => {
  const imageW = WINDOW_WIDTH - PADDING_HORIZONTAL * 2;
  const imageH = imageW / (375 / 115);

  return (
    <View style={styles.container}>
      <F8Header
        title="Information"
        backgroundColor={F8Colors.salmon}
      />
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Image
          source={helloWorldLogo}
          style={[styles.headerImage, { width: imageW, height: imageH }]}
        />

        <AboutLocation
          style={{ paddingHorizontal: PADDING_HORIZONTAL }}
          title="Facebook Developer Conference"
          date="April 18 + 19, 2017"
          venue="San Jose Convention Center"
          address={"150 West San Carlos Street
San Jose, CA 95113"}
        />

        <HorizontalRule
          style={styles.hr}
        />
        
        {/* Placeholder for other sections like WiFi, FAQ etc. */}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: F8Colors.white,
  },
  scrollContent: {
    paddingBottom: 80,
  },
  headerImage: {
    marginTop: 30,
    marginBottom: 50,
    marginHorizontal: PADDING_HORIZONTAL,
    resizeMode: "contain",
  },
  hr: {
    marginVertical: 30,
    marginHorizontal: PADDING_HORIZONTAL,
  },
});

export default F8InfoView;
