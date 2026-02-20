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
  Switch,
} from "react-native";
import { useSelector, useDispatch } from "react-redux";
import { RootState, AppDispatch } from "../store";
import F8Colors from "../common/F8Colors";
import { Text, Heading3, Paragraph } from "../common/F8Text";
import F8Header from "../common/F8Header";
import { logOut } from "../store/actions/login";

interface Props {
  visible: boolean;
  onClose: () => void;
}

const SettingsScreen = ({ visible, onClose }: Props) => {
  const user = useSelector((state: RootState) => state.user);
  const dispatch = useDispatch<AppDispatch>();

  const handleLogOut = () => {
    dispatch(logOut());
    onClose();
  };

  return (
    <Modal visible={visible} animationType="slide">
      <View style={styles.container}>
        <F8Header
          title="Settings"
          leftItem={{
            title: "Close",
            onPress: onClose,
          }}
        />
        
        <ScrollView style={styles.scroll}>
          <View style={styles.section}>
            <Heading3 style={styles.sectionTitle}>NOTIFICATIONS</Heading3>
            <View style={styles.row}>
              <Text style={styles.rowText}>Enabled</Text>
              <Switch 
                value={true} 
                trackColor={{ false: "#767577", true: F8Colors.blue }}
              />
            </View>
          </View>

          <View style={styles.section}>
            <Heading3 style={styles.sectionTitle}>ACCOUNT</Heading3>
            <Paragraph style={styles.infoText}>
              Logged in as {user.name || 'Visitor'}
            </Paragraph>
            <TouchableOpacity style={styles.logoutBtn} onPress={handleLogOut}>
              <Text style={styles.logoutText}>Log Out</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.section}>
            <Heading3 style={styles.sectionTitle}>ABOUT F8</Heading3>
            <View style={styles.row}>
              <Text style={styles.rowText}>Version</Text>
              <Text style={styles.valueText}>2.0.0 (OpenHarmony)</Text>
            </View>
          </View>
        </ScrollView>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
  },
  scroll: {
    flex: 1,
  },
  section: {
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: F8Colors.colorWithAlpha('black', 0.05),
  },
  sectionTitle: {
    fontSize: 12,
    color: F8Colors.lightText,
    marginBottom: 15,
    letterSpacing: 1,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 5,
  },
  rowText: {
    fontSize: 16,
    color: F8Colors.tangaroa,
  },
  valueText: {
    fontSize: 14,
    color: F8Colors.lightText,
  },
  infoText: {
    marginBottom: 20,
    fontSize: 14,
  },
  logoutBtn: {
    paddingVertical: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#FF3B30',
    borderRadius: 4,
  },
  logoutText: {
    color: '#FF3B30',
    fontWeight: 'bold',
  }
});

export default SettingsScreen;
