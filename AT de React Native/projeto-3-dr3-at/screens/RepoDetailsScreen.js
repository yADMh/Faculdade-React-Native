import React, { useEffect, useState } from 'react';
import { View, Text, Button, StyleSheet, ActivityIndicator } from 'react-native';
import { getRepoDetails } from '../api/githubApi';

const RepoDetailsScreen = ({ route, navigation }) => {
  const { repoId } = route.params; 
  const [repoDetails, setarRepoDetails] = useState(null);
  const [loading, setarLoad] = useState(true);

  useEffect(() => {
    const fetchRepoDetails = async () => {
      try {
        const data = await getRepoDetails(repoId);
        setarRepoDetails(data);
      } catch (error) {
        console.error('Erro ao carregar detalhes do repositório:', error);
      } finally {
        setarLoad(false);
      }
    };

    fetchRepoDetails();
  }, [repoId]);

  if (loading) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  if (!repoDetails) {
    return (
      <View style={styles.container}>
        <Text>Erro ao carregar detalhes do repositório.</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>{repoDetails.name}</Text>
      <Text>{repoDetails.description || 'Sem descrição disponível.'}</Text>
      <Text>Criado em: {new Date(repoDetails.created_at).toLocaleDateString()}</Text>
      <Text>Última atualização: {new Date(repoDetails.updated_at).toLocaleDateString()}</Text>
      <Text>Estrelas: {repoDetails.stargazers_count}</Text>
      <Text>Forks: {repoDetails.forks_count}</Text>

      <Button
        title="Ver Issues"
        onPress={() => {
          console.log("Navegando para Issues com repositório:", repoDetails.name); 
          navigation.navigate('Issues', {
            owner: repoDetails.owner.login, 
            repo: repoDetails.name,
          });
        }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#fff',
  },
  titulo: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },
});

export default RepoDetailsScreen;
