import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { images } from '../constants/images';

const ProfileScreen = () => {
  return (
    <View style={styles.container}>
      <Image source={images.bg} style={styles.background} resizeMode="cover" />
      
      <View style={styles.header}>
        <Text style={styles.title}>Profile</Text>
      </View>

      <View style={styles.profileCard}>
        <View style={styles.avatarContainer}>
          <Text style={styles.avatarText}>JD</Text>
        </View>
        <Text style={styles.name}>John Doe</Text>
        <Text style={styles.email}>john.doe@harmony.os</Text>
      </View>

      <View style={styles.menu}>
        <TouchableOpacity style={styles.menuItem}>
          <Text style={styles.menuText}>Account Settings</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.menuItem}>
          <Text style={styles.menuText}>Notification Preferences</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.menuItem}>
          <Text style={styles.menuText}>Help & Support</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.menuItem, { borderBottomWidth: 0 }]}>
          <Text style={[styles.menuText, { color: '#FF4444' }]}>Sign Out</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.version}>App Version 1.0.0 (HarmonyOS)</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#09090E' },
  background: { position: 'absolute', width: '100%', height: 300, zIndex: 0 },
  header: { marginTop: 60, paddingHorizontal: 20, marginBottom: 30 },
  title: { color: '#FFFFFF', fontSize: 28, fontWeight: 'bold' },
  profileCard: { alignItems: 'center', marginBottom: 40 },
  avatarContainer: { width: 100, height: 100, borderRadius: 50, backgroundColor: '#FFD700', justifyContent: 'center', alignItems: 'center', marginBottom: 15 },
  avatarText: { color: '#000000', fontSize: 32, fontWeight: 'bold' },
  name: { color: '#FFFFFF', fontSize: 22, fontWeight: 'bold' },
  email: { color: '#9CA3AF', fontSize: 14, marginTop: 5 },
  menu: { backgroundColor: '#0F0F14', marginHorizontal: 20, borderRadius: 16, paddingVertical: 5 },
  menuItem: { padding: 20, borderBottomWidth: 1, borderBottomColor: '#1A1A1A' },
  menuText: { color: '#FFFFFF', fontSize: 16 },
  version: { color: '#4B5563', fontSize: 12, textAlign: 'center', marginTop: 40 },
});

export default ProfileScreen;
