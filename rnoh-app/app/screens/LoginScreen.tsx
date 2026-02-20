/**
 * Copyright 2016 Facebook, Inc.
 *
 * You are hereby granted a non-exclusive, worldwide, royalty-free license to
 * use, copy, modify, and distribute this software in source code or binary
 * form for use in connection with the web services and APIs provided by
 * Facebook.
 */

import React, { useState, useEffect, useRef } from "react";
import {
  Animated,
  Dimensions,
  Image,
  StatusBar,
  View,
  TouchableOpacity,
  StyleSheet,
  ImageStyle,
  ViewStyle,
  Linking,
  Alert,
} from "react-native";
import { useDispatch } from "react-redux";
import { skipLogin, logIn } from "../store/actions/login";
import F8Colors from "../common/F8Colors";
import F8Fonts from "../common/F8Fonts";
import { Text, Heading1 } from "../common/F8Text";
import F8Button from "../common/F8Button";

const FB_APP_ID = '2111936152595279'; 
const REDIRECT_URI = 'f8://login-success';

const WINDOW_WIDTH = Dimensions.get("window").width;
const WINDOW_HEIGHT = Dimensions.get("window").height;
const VERTICAL_BREAKPOINT = WINDOW_HEIGHT <= 600;
const HEADER_HEIGHT = VERTICAL_BREAKPOINT ? 220 : 285;

const LoginScreen = () => {
  const dispatch = useDispatch();
  const anim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Listen for the redirect back to the app
    const subscription = Linking.addEventListener('url', (event) => {
      if (event.url.startsWith(REDIRECT_URI)) {
        // Parse token from URL (e.g., f8://login-success?access_token=...)
        console.log('Login Success Redirect:', event.url);
        dispatch(logIn("fb-real-user", "Facebook User"));
      }
    });

    return () => subscription.remove();
  }, [dispatch]);

  const handleFBLogin = () => {
    const authUrl = `https://www.facebook.com/v12.0/dialog/oauth?client_id=${FB_APP_ID}&redirect_uri=${encodeURIComponent(REDIRECT_URI)}&response_type=token`;
    
    Linking.openURL(authUrl).catch(err => {
      Alert.alert("Error", "Failed to open browser: " + err.message);
    });
  };

  useEffect(() => {
    Animated.timing(anim, {
      toValue: 3000,
      duration: 3000,
      useNativeDriver: true,
    }).start();
  }, [anim]);

  const fadeIn = (delay: number, from = 0) => {
    return {
      opacity: anim.interpolate({
        inputRange: [delay, Math.min(delay + 500, 3000)],
        outputRange: [0, 1],
        extrapolate: "clamp",
      }),
      transform: [
        {
          translateY: anim.interpolate({
            inputRange: [delay, Math.min(delay + 500, 3000)],
            outputRange: [from, 0],
            extrapolate: "clamp",
          }),
        },
      ],
    };
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.header}>
        {/* Placeholder for patterns if assets are missing */}
        <View style={[styles.headerPattern, { backgroundColor: F8Colors.iceberg, opacity: 0.2 }]} />
        <View style={styles.mainHeadingSection}>
          <Animated.View style={fadeIn(500, 5)}>
            <Heading1 style={styles.h1}>
              F8 OpenHarmony
            </Heading1>
          </Animated.View>
          <Animated.Text
            style={[styles.whenWhereText, fadeIn(1200, 10)] as any}
          >
            FEBRUARY 20 / SHENZHEN, CHINA
          </Animated.Text>
        </View>
      </View>

      <View style={styles.content}>
        <Animated.View style={[styles.loginSection, fadeIn(1900, 20)]}>
          <Text style={styles.loginComment}>
            Experience the original F8 2017 UI on HarmonyOS.
          </Text>
          
          <F8Button 
            theme="fb"
            caption="Log in with Facebook"
            onPress={handleFBLogin}
          />

          <TouchableOpacity
            onPress={() => dispatch(skipLogin())}
            style={styles.skipButton}
          >
            <Text style={styles.skipText}>SKIP FOR NOW</Text>
          </TouchableOpacity>
        </Animated.View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: F8Colors.bianca,
  },
  header: {
    height: HEADER_HEIGHT,
    alignItems: "center",
    justifyContent: "center",
  },
  headerPattern: {
    position: "absolute",
    left: 0,
    top: 0,
    right: 0,
    bottom: 0,
  },
  mainHeadingSection: {
    paddingTop: 40,
  },
  content: {
    flex: 1,
    justifyContent: "center",
    paddingHorizontal: 20,
  },
  h1: {
    textAlign: "center",
  },
  whenWhereText: {
    marginTop: 12,
    textAlign: "center",
    color: F8Colors.tangaroa,
    fontSize: 14,
    fontWeight: 'bold',
  },
  loginSection: {
    alignItems: "center",
    paddingHorizontal: 20,
  },
  loginComment: {
    textAlign: "center",
    fontSize: 15,
    color: F8Colors.pink,
    fontWeight: "600",
    marginBottom: 23,
  },
  skipButton: {
    marginTop: 20,
    height: 44,
    alignSelf: "stretch",
    alignItems: "center",
    justifyContent: "center",
  },
  skipText: {
    color: F8Colors.colorWithAlpha("tangaroa", 0.5),
    fontWeight: 'bold',
  },
});

export default LoginScreen;
