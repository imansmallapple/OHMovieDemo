import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const SaveScreen = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Saved Movies</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#09090E' },
  text: { color: '#FFFFFF', fontSize: 20 },
});

export default SaveScreen;
