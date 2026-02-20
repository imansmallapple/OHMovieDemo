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
  TextInput,
  ActivityIndicator,
  Alert,
} from "react-native";
import { useDispatch } from "react-redux";
import { skipLogin, logIn } from "../store/actions/login";
import F8Colors from "../common/F8Colors";
import { Text, Heading1 } from "../common/F8Text";
import F8Button from "../common/F8Button";

const WINDOW_HEIGHT = Dimensions.get("window").height;
const HEADER_HEIGHT = WINDOW_HEIGHT <= 600 ? 180 : 240;

const LoginScreen = () => {
  const dispatch = useDispatch();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const anim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(anim, {
      toValue: 1,
      duration: 1000,
      useNativeDriver: true,
    }).start();
  }, [anim]);

  const handleLogin = async () => {
    if (!username || !password) {
      Alert.alert("Error", "Please enter both username and password.");
      return;
    }

    setIsLoading(true);
    
    // Simulate a real network delay
    setTimeout(() => {
      setIsLoading(false);
      // In a real app, you would validate credentials against a server here
      dispatch(logIn("user-123", username));
    }, 1500);
  };

  const fadeIn = (delay: number) => ({
    opacity: anim.interpolate({
      inputRange: [0, 1],
      outputRange: [0, 1],
    }),
    transform: [{
      translateY: anim.interpolate({
        inputRange: [0, 1],
        outputRange: [20, 0],
      })
    }]
  });

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.header}>
        <Heading1 style={styles.h1}>F8 OpenHarmony</Heading1>
        <Text style={styles.subtitle}>Welcome back!</Text>
      </View>

      <View style={styles.form}>
        <TextInput
          style={styles.input}
          placeholder="Username"
          value={username}
          onChangeText={setUsername}
          autoCapitalize="none"
        />
        <TextInput
          style={styles.input}
          placeholder="Password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />

        {isLoading ? (
          <ActivityIndicator size="large" color={F8Colors.blue} style={{ marginVertical: 20 }} />
        ) : (
          <F8Button 
            theme="fb"
            caption="Log In"
            onPress={handleLogin}
          />
        )}

        <TouchableOpacity
          onPress={() => dispatch(skipLogin())}
          style={styles.skipButton}
        >
          <Text style={styles.skipText}>SKIP FOR NOW</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
  },
  header: {
    height: HEADER_HEIGHT,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: F8Colors.blue,
  },
  h1: {
    color: 'white',
  },
  subtitle: {
    color: 'rgba(255,255,255,0.8)',
    marginTop: 10,
  },
  form: {
    flex: 1,
    padding: 30,
    marginTop: -20,
    backgroundColor: 'white',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },
  input: {
    height: 50,
    borderBottomWidth: 1,
    borderBottomColor: '#EEEEEE',
    marginBottom: 20,
    fontSize: 16,
  },
  skipButton: {
    marginTop: 30,
    alignItems: "center",
  },
  skipText: {
    color: F8Colors.lightText,
    fontWeight: 'bold',
  },
});

export default LoginScreen;
