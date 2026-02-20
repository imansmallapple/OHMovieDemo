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
  Platform,
  ImageSourcePropType,
  ViewStyle,
  TextStyle,
} from "react-native";
// Mock safe area insets if native part is missing
const useSafeAreaInsets = () => ({ top: 25, bottom: 0, left: 0, right: 0 });
import { Text, HeaderTitle } from "./F8Text";
import F8Colors from "./F8Colors";

export type Layout = "default" | "icon" | "title";

export type Item = {
  title?: string;
  icon?: ImageSourcePropType;
  layout?: Layout;
  onPress?: () => void;
};

interface F8HeaderProps {
  title?: string;
  leftItem?: Item;
  rightItem?: Item;
  navItem?: Item & { back?: boolean };
  backgroundColor?: string;
  titleColor?: string;
  itemsColor?: string;
  style?: ViewStyle;
  children?: React.ReactNode;
}

const F8Header = ({
  title,
  leftItem,
  rightItem,
  navItem,
  backgroundColor = F8Colors.blue,
  titleColor = F8Colors.yellow,
  itemsColor = F8Colors.white,
  style,
  children,
}: F8HeaderProps) => {
  const insets = useSafeAreaInsets();

  const renderItem = (item?: Item, side: "left" | "right" = "left") => {
    if (!item) return null;

    const { title: itemTitle, icon, layout, onPress } = item;
    let content;

    if (layout !== "icon" && itemTitle) {
      content = (
        <Text style={[styles.itemText, { color: itemsColor }]}>
          {itemTitle.toUpperCase()}
        </Text>
      );
    } else if (icon) {
      content = <Image source={icon} style={{ tintColor: itemsColor }} />;
    }

    return (
      <TouchableOpacity
        onPress={onPress}
        style={[
          styles.itemWrapper,
          side === "left" ? { alignItems: "flex-start" } : { alignItems: "flex-end" },
        ]}
      >
        {content}
      </TouchableOpacity>
    );
  };

  // Handle navItem (back button logic)
  let finalLeftItem = leftItem;
  if (navItem) {
    if (navItem.back) {
      // Placeholder for back icon - in a real app, you'd use an actual asset
      finalLeftItem = { ...navItem, layout: "icon" };
    } else {
      finalLeftItem = navItem;
    }
  }

  return (
    <View
      style={[
        styles.header,
        {
          backgroundColor,
          paddingTop: insets.top,
          height: 56 + insets.top, // Standard material header height
        },
        style,
      ]}
    >
      <View style={styles.leftItem}>{renderItem(finalLeftItem, "left")}</View>
      <View style={styles.centerItem}>
        {children ? (
          children
        ) : (
          <HeaderTitle numberOfLines={1} style={{ color: titleColor }}>
            {title}
          </HeaderTitle>
        )}
      </View>
      <View style={styles.rightItem}>{renderItem(rightItem, "right")}</View>
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    width: "100%",
    elevation: 4,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
  },
  leftItem: {
    flex: 1,
  },
  centerItem: {
    flex: 3,
    alignItems: "center",
  },
  rightItem: {
    flex: 1,
  },
  itemWrapper: {
    padding: 16,
    justifyContent: "center",
  },
  itemText: {
    fontSize: 13,
    fontWeight: "bold",
  },
});

export default F8Header;
