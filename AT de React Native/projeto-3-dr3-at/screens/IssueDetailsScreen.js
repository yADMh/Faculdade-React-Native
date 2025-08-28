import React, { useEffect, useState } from 'react';
import { View, Text, Button, ActivityIndicator, StyleSheet } from 'react-native';
import axios from 'axios';

const IssueDetailsScreen = ({ route, navigation }) => {
  const { owner, repo, issueId } = route.params;

  const [issueDetails, setarIssueDetails] = useState(null);
  const [loading, setarLoad] = useState(true);

  useEffect(() => {
    const fetchIssueDetails = async () => {

      const url = `https://api.github.com/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}/issues/${issueId}`;

      try {
        const response = await axios.get(url);
        setarIssueDetails(response.data);
      } catch (err) {
        alert(`Erro ao carregar detalhes da issue: ${err.response?.data?.message || err.message}`);
      } finally {
        setarLoad(false);
      }
    };

    fetchIssueDetails();
  }, [owner, repo, issueId]);

  const trocarIssueEstado = async () => {
    const newState = issueDetails.state === 'open' ? 'closed' : 'open';
    try {
      await axios.patch(
        `https://api.github.com/repos/${owner}/${repo}/issues/${issueId}`,
        { state: newState }
      );
      setarIssueDetails(prev => ({ ...prev, state: newState }));
    } catch (err) {
      console.error('Erro ao atualizar status da issue:', err);
      alert(`Erro ao atualizar o status da issue: ${err.response?.data?.message || err.message}`);
    }
  };

  if (loading) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color="#0000ff" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {issueDetails ? (
        <>
          <Text style={styles.titulo}>{issueDetails.title}</Text>
          <Text>{issueDetails.body || 'Sem descrição disponível.'}</Text>
          <Text>Status: {issueDetails.state}</Text>
        </>
      ) : (
        <Text>Erro ao carregar detalhes da issue.</Text>
      )}
      <Button title="Voltar" onPress={() => navigation.goBack()} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
  },
});

export default IssueDetailsScreen;
