/**
 * Copyright 2016 Facebook, Inc.
 *
 * You are hereby granted a non-exclusive, worldwide, royalty-free license to
 * use, copy, modify, and distribute this software in source code or binary
 * form for use in connection with the web services and APIs provided by
 * Facebook.
 */

import React from "react";
import { View, Image, StyleSheet, ViewStyle, TextStyle, ImageSourcePropType } from "react-native";
import { Paragraph, Heading3 } from "../../common/F8Text";
import F8Colors from "../../common/F8Colors";

interface Props {
  style?: ViewStyle | ViewStyle[];
  title?: string;
  titleStyles?: TextStyle;
  image?: ImageSourcePropType;
  text: string;
  textStyles?: TextStyle;
  children?: React.ReactNode;
}

const EmptySchedule = ({ style, title, titleStyles, image, text, textStyles, children }: Props) => {
  return (
    <View style={[styles.container, style]}>
      <View style={styles.content}>
        {image && <Image style={styles.image} source={image} />}
        {title && (
          <Heading3 style={[styles.title, titleStyles]}>
            {title}
          </Heading3>
        )}
        <Paragraph style={[styles.text, textStyles]}>
          {text}
        </Paragraph>
        {children}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    justifyContent: "center",
  },
  content: {
    padding: 30,
    alignItems: "center",
  },
  image: {
    marginBottom: 20,
  },
  title: {
    color: F8Colors.blue,
    textAlign: "center",
    marginBottom: 10,
  },
  text: {
    textAlign: "center",
    marginBottom: 35,
  }
});

export default EmptySchedule;
