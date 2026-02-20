/**
 * Copyright 2016 Facebook, Inc.
 *
 * You are hereby granted a non-exclusive, worldwide, royalty-free license to
 * use, copy, modify, and distribute this software in source code or binary
 * form for use in connection with the web services and APIs provided by
 * Facebook.
 */

import React from "react";
import { Text as RNText, View, StyleSheet, Platform, TextProps, ViewProps } from "react-native";
import F8Colors from "./F8Colors";
import F8Fonts from "./F8Fonts";

interface F8TextProps extends TextProps {
  children?: React.ReactNode;
}

export const Text = ({ style, ...props }: F8TextProps) => (
  <RNText style={[styles.text, style]} {...props} />
);

export const Heading1 = ({ style, ...props }: F8TextProps) => (
  <RNText style={[styles.h1, style]} {...props} />
);

export const Heading2 = ({ style, ...props }: F8TextProps) => (
  <RNText style={[styles.h2, style]} {...props} />
);

export const Heading3 = ({ style, ...props }: F8TextProps) => (
  <RNText style={[styles.h3, style]} {...props} />
);

export const Heading4 = ({ style, ...props }: F8TextProps) => (
  <RNText style={[styles.h4, style]} {...props} />
);

export const Heading5 = ({ style, ...props }: F8TextProps) => (
  <RNText style={[styles.h5, style]} {...props} />
);

export const Paragraph = ({ style, ...props }: F8TextProps) => (
  <RNText style={[styles.p, style]} {...props} />
);

export const HeaderTitle = ({ style, ...props }: F8TextProps) => (
  <RNText style={[styles.headerTitle, style]} {...props} />
);

export const HorizontalRule = ({ style, ...props }: ViewProps) => (
  <View style={[styles.hr, style]} {...props} />
);

const styles = StyleSheet.create({
  text: {
    fontFamily: F8Fonts.default,
    color: F8Colors.darkText,
  },
  h1: {
    fontFamily: F8Fonts.h1,
    fontSize: F8Fonts.normalize(30),
    lineHeight: F8Fonts.lineHeight(37),
    color: F8Colors.blue,
    fontWeight: 'bold',
  },
  h2: {
    fontFamily: F8Fonts.h2,
    fontSize: F8Fonts.normalize(23),
    lineHeight: F8Fonts.lineHeight(27),
    color: F8Colors.tangaroa,
    letterSpacing: -0.24,
    fontWeight: '600',
  },
  h3: {
    fontFamily: F8Fonts.h3,
    fontSize: F8Fonts.normalize(17),
    lineHeight: F8Fonts.lineHeight(20),
    color: F8Colors.sapphire,
    letterSpacing: -0.11,
    fontWeight: '600',
  },
  h4: {
    fontFamily: F8Fonts.h4,
    fontSize: F8Fonts.normalize(13),
    lineHeight: F8Fonts.lineHeight(22),
    color: F8Colors.tangaroa,
  },
  h5: {
    fontFamily: F8Fonts.default,
    fontSize: F8Fonts.normalize(13),
    lineHeight: F8Fonts.lineHeight(22),
    color: F8Colors.tangaroa,
  },
  p: {
    fontFamily: F8Fonts.p,
    fontSize: F8Fonts.normalize(17),
    lineHeight: F8Fonts.lineHeight(25),
    color: F8Colors.tangaroa,
  },
  hr: {
    height: 1,
    backgroundColor: F8Colors.colorWithAlpha("black", 0.1),
  },
  headerTitle: {
    fontFamily: F8Fonts.default,
    fontSize: Platform.select({ ios: 17, android: 20, default: 20 }),
    fontWeight: '600',
    color: F8Colors.white,
  },
});
