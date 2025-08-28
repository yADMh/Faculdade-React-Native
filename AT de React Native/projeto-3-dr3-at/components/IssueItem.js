import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

const IssueItem = ({ issue }) => {
  return (
    <TouchableOpacity>  
      <View style={styles.container}>
        <Text style={styles.titulo}>{issue.title}</Text>
        <Text>Status: {issue.state}</Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: { padding: 10, borderBottomWidth: 1, borderBottomColor: '#ddd' },
  titulo: { fontWeight: 'bold', fontSize: 18 },
});

export default IssueItem;
