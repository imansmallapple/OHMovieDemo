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
  StyleSheet,
  Modal,
  Alert,
} from "react-native";
import F8Colors from "../common/F8Colors";
import { Heading2, Paragraph } from "../common/F8Text";
import F8Header from "../common/F8Header";
import F8Button from "../common/F8Button";
import StarRating from "../common/StarRating";
import { Session } from "../store/reducers/sessions";

interface Props {
  visible: boolean;
  onClose: () => void;
  session: Session | null;
}

const RatingScreen = ({ visible, onClose, session }: Props) => {
  const [rating, setRating] = useState(0);

  const handleSubmit = () => {
    // In a real app, this would dispatch an action to save the rating
    Alert.alert("Thank You", "Your feedback has been submitted!");
    onClose();
    setRating(0); // Reset for next time
  };

  if (!session) return null;

  return (
    <Modal visible={visible} animationType="slide">
      <View style={styles.container}>
        <F8Header
          title="Review Session"
          backgroundColor={F8Colors.salmon}
          leftItem={{
            title: "Cancel",
            onPress: onClose,
          }}
        />
        
        <View style={styles.content}>
          <Heading2 style={styles.title}>{session.title}</Heading2>
          <Paragraph style={styles.description}>
            How would you rate this session?
          </Paragraph>

          <View style={styles.ratingContainer}>
            <StarRating rating={rating} onChange={setRating} />
          </View>

          <F8Button
            caption="Submit Rating"
            onPress={handleSubmit}
            theme={rating > 0 ? "blue" : "disabled"}
          />
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
  },
  content: {
    padding: 30,
    alignItems: 'center',
  },
  title: {
    textAlign: 'center',
    marginBottom: 10,
    color: F8Colors.blue,
  },
  description: {
    textAlign: 'center',
    marginBottom: 30,
    color: F8Colors.lightText,
  },
  ratingContainer: {
    marginBottom: 40,
  }
});

export default RatingScreen;
