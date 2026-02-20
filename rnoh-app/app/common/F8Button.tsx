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
  TouchableOpacity,
  Image,
  ImageSourcePropType,
  ViewStyle,
  TextStyle,
  ImageStyle,
} from "react-native";
import F8Colors from "./F8Colors";
import F8Fonts from "./F8Fonts";
import { Text } from "./F8Text";

const BUTTON_HEIGHT = 52;
const BUTTON_HEIGHT_SM = 32;

export type ButtonTheme =
  | "pink"
  | "blue"
  | "yellow"
  | "fb"
  | "white"
  | "bordered"
  | "bordered-pink"
  | "disabled"
  | "maps"
  | "mapsInactive"
  | "transparent";

export type ButtonType = "default" | "round" | "small";

interface F8ButtonProps {
  theme?: ButtonTheme;
  type?: ButtonType;
  opacity?: number;
  icon?: ImageSourcePropType;
  caption?: string;
  style?: ViewStyle;
  fontSize?: number;
  onPress?: () => void;
}

const F8Button = ({
  theme = "pink",
  type = "default",
  opacity = 1,
  icon,
  caption,
  style,
  fontSize,
  onPress,
}: F8ButtonProps) => {
  const { buttonTheme, iconTheme, captionTheme } = getThemeStyles(theme);
  const { containerType, buttonType, iconType, captionType } = getTypeStyles(type);

  const formattedCaption = caption ? caption.toUpperCase() : "";

  const content = (
    <View style={[styles.button, buttonTheme, buttonType, { opacity }]}>
      {icon && (
        <Image source={icon} style={[styles.icon, iconTheme, iconType]} />
      )}
      {caption && (
        <Text
          style={[
            styles.caption,
            captionTheme,
            captionType,
            fontSize ? { fontSize } : null,
          ]}
        >
          {formattedCaption}
        </Text>
      )}
    </View>
  );

  if (onPress) {
    return (
      <TouchableOpacity
        onPress={onPress}
        activeOpacity={0.5}
        style={[styles.container, containerType, style]}
      >
        {content}
      </TouchableOpacity>
    );
  }

  return (
    <View style={[styles.container, containerType, style]}>
      {content}
    </View>
  );
};

const getThemeStyles = (theme: ButtonTheme) => {
  let buttonTheme: ViewStyle = {};
  let iconTheme: ImageStyle = {};
  let captionTheme: TextStyle = {};

  switch (theme) {
    case "yellow":
      buttonTheme = { backgroundColor: F8Colors.yellow };
      iconTheme = { tintColor: F8Colors.pink };
      captionTheme = { color: F8Colors.pink };
      break;
    case "blue":
      buttonTheme = { backgroundColor: F8Colors.blue };
      iconTheme = { tintColor: F8Colors.white };
      captionTheme = { color: F8Colors.white };
      break;
    case "fb":
      buttonTheme = { backgroundColor: F8Colors.facebookBlue };
      iconTheme = { tintColor: F8Colors.white };
      captionTheme = { color: F8Colors.white };
      break;
    case "white":
      buttonTheme = { backgroundColor: F8Colors.white };
      iconTheme = { tintColor: F8Colors.pink };
      captionTheme = { color: F8Colors.pink };
      break;
    case "bordered":
      buttonTheme = {
        backgroundColor: "transparent",
        borderWidth: 1,
        borderColor: F8Colors.tangaroa,
      };
      iconTheme = { tintColor: F8Colors.tangaroa };
      captionTheme = { color: F8Colors.tangaroa };
      break;
    case "bordered-pink":
      buttonTheme = {
        backgroundColor: "transparent",
        borderWidth: 1,
        borderColor: F8Colors.pink,
      };
      iconTheme = { tintColor: F8Colors.pink };
      captionTheme = { color: F8Colors.pink };
      break;
    case "maps":
      buttonTheme = {
        backgroundColor: "transparent",
        borderWidth: 1,
        borderColor: F8Colors.purple,
      };
      iconTheme = { tintColor: F8Colors.tangaroa };
      captionTheme = { color: F8Colors.tangaroa };
      break;
    case "mapsInactive":
      buttonTheme = {
        backgroundColor: "transparent",
        borderWidth: 1,
        borderColor: "transparent",
      };
      iconTheme = { tintColor: F8Colors.tangaroa };
      captionTheme = { color: F8Colors.tangaroa };
      break;
    case "disabled":
      buttonTheme = { backgroundColor: F8Colors.blueBayoux };
      iconTheme = { tintColor: F8Colors.white, opacity: 0.5 };
      captionTheme = { color: F8Colors.white, opacity: 0.5 };
      break;
    case "transparent":
      buttonTheme = { backgroundColor: "transparent" };
      iconTheme = { tintColor: F8Colors.tangaroa };
      captionTheme = { color: F8Colors.tangaroa };
      break;
    default:
      buttonTheme = { backgroundColor: F8Colors.pink };
      iconTheme = { tintColor: "white" };
      captionTheme = { color: "white" };
  }

  return { buttonTheme, iconTheme, captionTheme };
};

const getTypeStyles = (type: ButtonType) => {
  let containerType: ViewStyle = {};
  let buttonType: ViewStyle = {};
  let iconType: ImageStyle = {};
  let captionType: TextStyle = {};

  if (type === "round") {
    buttonType = { width: BUTTON_HEIGHT, paddingHorizontal: 0 };
    iconType = { marginRight: 0 };
    captionType = { fontSize: 13 };
  } else if (type === "small") {
    containerType = { height: BUTTON_HEIGHT_SM };
    buttonType = { paddingHorizontal: 15 };
    iconType = { marginRight: 0 };
    captionType = { fontSize: 13 };
  }

  return { containerType, buttonType, iconType, captionType };
};

const styles = StyleSheet.create({
  container: {
    height: BUTTON_HEIGHT,
  },
  button: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 30,
    borderRadius: BUTTON_HEIGHT / 2,
  },
  icon: {
    marginRight: 12,
  },
  caption: {
    fontFamily: F8Fonts.button,
    fontSize: 15,
    textAlign: "center",
    fontWeight: 'bold',
  },
});

export default F8Button;
