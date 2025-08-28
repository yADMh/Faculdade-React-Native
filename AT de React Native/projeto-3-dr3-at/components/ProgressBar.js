import React from 'react';
import { View, StyleSheet } from 'react-native';

const ProgressBar = ({ progress }) => {
  return (
    <View style={styles.barra}>
      <View style={[styles.progresso, { width: `${progress}%` }]} />
    </View>
  );
};

const styles = StyleSheet.create({
  barra: {
    height: 10,
    width: '80%',
    backgroundColor: '#e0e0e0',
    borderRadius: 5,
    overflow: 'hidden',
    marginVertical: 20,
  },
  progresso: {
    height: '100%',
    backgroundColor: '#007bff',
  },
});

export default ProgressBar;
