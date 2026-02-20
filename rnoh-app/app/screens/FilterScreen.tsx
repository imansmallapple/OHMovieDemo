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
  ScrollView,
  Modal,
} from "react-native";
import { useSelector, useDispatch } from "react-redux";
import { RootState } from "../store";
import F8Colors from "../common/F8Colors";
import { Text, Heading2, Heading3 } from "../common/F8Text";
import F8Header from "../common/F8Header";

interface Props {
  visible: boolean;
  onClose: () => void;
}

const FilterScreen = ({ visible, onClose }: Props) => {
  const filter = useSelector((state: RootState) => state.filter);
  const dispatch = useDispatch();

  const toggleFilter = (topic: string) => {
    dispatch({ type: 'TOGGLE_FILTER', topic });
  };

  const clearFilters = () => {
    dispatch({ type: 'CLEAR_FILTERS' });
  };

  return (
    <Modal visible={visible} animationType="slide">
      <View style={styles.container}>
        <F8Header
          title="Filter"
          leftItem={{
            title: "Cancel",
            onPress: onClose,
          }}
          rightItem={{
            title: "Clear",
            onPress: clearFilters,
          }}
        />
        
        <ScrollView style={styles.scroll}>
          <View style={styles.section}>
            <Heading3 style={styles.sectionTitle}>CHOOSE TOPICS</Heading3>
            {Object.keys(filter).map((topic) => (
              <TouchableOpacity
                key={topic}
                style={styles.item}
                onPress={() => toggleFilter(topic)}
              >
                <Text style={[styles.topicText, !filter[topic] && styles.inactiveText]}>
                  {topic}
                </Text>
                <View style={[
                  styles.checkbox,
                  filter[topic] ? styles.checked : styles.unchecked
                ]} />
              </TouchableOpacity>
            ))}
          </View>
        </ScrollView>

        <TouchableOpacity style={styles.applyBtn} onPress={onClose}>
          <Text style={styles.applyText}>APPLY FILTERS</Text>
        </TouchableOpacity>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: F8Colors.darkBackground,
  },
  scroll: {
    flex: 1,
  },
  section: {
    padding: 20,
  },
  sectionTitle: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.5)',
    marginBottom: 20,
    letterSpacing: 1,
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.1)',
  },
  topicText: {
    fontSize: 18,
    color: 'white',
  },
  inactiveText: {
    color: 'rgba(255,255,255,0.3)',
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
  },
  checked: {
    backgroundColor: F8Colors.yellow,
    borderColor: F8Colors.yellow,
  },
  unchecked: {
    borderColor: 'rgba(255,255,255,0.3)',
  },
  applyBtn: {
    backgroundColor: F8Colors.yellow,
    padding: 20,
    alignItems: 'center',
  },
  applyText: {
    color: F8Colors.blue,
    fontWeight: 'bold',
    fontSize: 16,
  }
});

export default FilterScreen;
