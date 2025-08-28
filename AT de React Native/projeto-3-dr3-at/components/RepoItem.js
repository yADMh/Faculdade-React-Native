import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

const RepoItem = ({ repo }) => {
  return (
    <TouchableOpacity>
      <View style={styles.container}>
        <Text style={styles.titulo}>{repo.name}</Text>
        <Text>{repo.description}</Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: { padding: 10, borderBottomWidth: 1, borderBottomColor: '#ddd' },
  titulo: { fontWeight: 'bold', fontSize: 18 },
});

export default RepoItem;
