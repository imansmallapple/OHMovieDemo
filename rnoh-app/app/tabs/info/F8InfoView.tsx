/**
 * Copyright 2016 Facebook, Inc.
 *
 * You are hereby granted a non-exclusive, worldwide, royalty-free license to
 * use, copy, modify, and distribute this software in source code or binary
 * form for use in connection with the web services and APIs provided by
 * Facebook.
 */

import React from "react";
import { ScrollView, StyleSheet, Dimensions, Image, View } from "react-native";
import { useSelector } from "react-redux";
import ListContainer from "../../common/ListContainer";
import PureListView from "../../common/PureListView";
import F8Colors from "../../common/F8Colors";
import { HorizontalRule } from "../../common/F8Text";
import AboutLocation from "./AboutLocation";
import NotificationCell from "./NotificationCell";
import WiFiDetails from "./WiFiDetails";
import CommonQuestions from "./CommonQuestions";
import LinksList from "./LinksList";
import { RootState } from "../../store";

const PADDING_HORIZONTAL = 18;
const WINDOW_WIDTH = Dimensions.get("window").width;
const helloWorldLogo = require('../../images/hello-world.png');

const F8InfoView = () => {
  const notifications = useSelector((state: RootState) => [
    ...state.notifications.server,
    ...state.notifications.push
  ]).sort((a, b) => b.time - a.time);

  const config = useSelector((state: RootState) => state.config);

  const imageW = WINDOW_WIDTH - PADDING_HORIZONTAL * 2;
  const imageH = imageW / (375 / 115);

  const renderAbout = () => (
    <ScrollView 
      title="About"
      style={styles.scroll}
      contentContainerStyle={styles.scrollContent}
    >
      <Image
        source={helloWorldLogo}
        style={[styles.headerImage, { width: imageW, height: imageH }]}
      />
      <AboutLocation
        style={{ paddingHorizontal: PADDING_HORIZONTAL }}
        title="Facebook Developer Conference"
        date="April 18 + 19, 2017"
        venue="San Jose Convention Center"
        address={`150 West San Carlos Street\nSan Jose, CA 95113`}
      />
      
      <HorizontalRule style={styles.hr} />
      
      <WiFiDetails 
        network="F8-2017" 
        password="facebookmessenger" 
      />

      <HorizontalRule style={styles.hr} />

      <CommonQuestions 
        title="Frequently Asked Questions"
        faqs={[
          { question: "Where can I find the schedule?", answer: "The full schedule is available in the Schedule tab." },
          { question: "Is there child care available?", answer: "Yes, child care is provided at the Fairmont hotel." }
        ]}
        style={{ paddingHorizontal: PADDING_HORIZONTAL }}
      />

      <HorizontalRule style={styles.hr} />

      <LinksList 
        title="Resources"
        links={[
          { title: "Developer Documentation", url: "https://developers.facebook.com/docs" },
          { title: "Facebook Open Source", url: "https://opensource.facebook.com" }
        ]}
      />
    </ScrollView>
  );

  const renderNotifications = () => (
    <PureListView
      title="Notifications"
      data={notifications}
      renderItem={({ item, index }) => (
        <NotificationCell
          notification={item}
          isFirst={index === 0}
        />
      )}
    />
  );

  return (
    <ListContainer
      title="INFORMATION"
      headerBackgroundColor={F8Colors.salmon}
    >
      {renderAbout()}
      {renderNotifications()}
    </ListContainer>
  );
};

const styles = StyleSheet.create({
  scroll: {
    flex: 1,
    backgroundColor: 'white',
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
