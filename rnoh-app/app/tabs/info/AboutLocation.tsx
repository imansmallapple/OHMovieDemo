/**
 * Copyright 2016 Facebook, Inc.
 *
 * You are hereby granted a non-exclusive, worldwide, royalty-free license to
 * use, copy, modify, and distribute this software in source code or binary
 * form for use in connection with the web services and APIs provided by
 * Facebook.
 */

import React from "react";
import { View, ViewStyle, StyleSheet } from "react-native";
import { Paragraph, Heading4 } from "../../common/F8Text";
import F8Colors from "../../common/F8Colors";
import DirectionsLink from "./DirectionsLink";

interface Props {
  title?: string;
  date?: string;
  venue?: string;
  address?: string;
  style?: ViewStyle;
}

const AboutLocation = ({ title, date, venue, address, style }: Props) => {
  return (
    <View style={style}>
      {title && <Heading4 style={styles.title}>{title.toUpperCase()}</Heading4>}
      {date && <Paragraph>{date}</Paragraph>}
      {venue && <Paragraph>{venue}</Paragraph>}
      {address && (
        <DirectionsLink address={address.replace("\n", " ")}>
          <Paragraph style={styles.address}>
            {address}
          </Paragraph>
        </DirectionsLink>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  title: {
    marginBottom: 8,
  },
  address: {
    color: F8Colors.blue,
    textDecorationLine: "underline",
  },
});

export default AboutLocation;
