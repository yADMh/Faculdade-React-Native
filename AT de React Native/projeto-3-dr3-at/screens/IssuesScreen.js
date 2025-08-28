import React, { useEffect, useState } from 'react';
import { View, FlatList, StyleSheet, Text, RefreshControl, TextInput, Button, ActivityIndicator, ScrollView } from 'react-native';
import { Swipeable } from 'react-native-gesture-handler';
import { getRepoIssues, updateIssueState } from '../api/githubApi';
import IssueItem from '../components/IssueItem';

const IssuesScreen = ({ route, navigation }) => {
  const { owner, repo } = route.params;
  const [issues, setarIssues] = useState([]);
  const [issueFiltradas, setarIssuesFiltradas] = useState([]);
  const [error, setarError] = useState(null);
  const [refreshing, setarRefresh] = useState(false);
  const [loading, setarLoad] = useState(true);
  const [filter, setarFiltro] = useState('');
  const [ordem, setarOrdem] = useState('asc');

  useEffect(() => {
    fetchIssues();
  }, [owner, repo]);

  useEffect(() => {
    const filtrado = issues.filter((issue) =>
      issue.title.toLowerCase().includes(filter.toLowerCase())
    );
    setarIssuesFiltradas(ordem === 'asc' ? filtrado : filtrado.reverse());
  }, [filter, ordem, issues]);

  const fetchIssues = async () => {
    setarLoad(true);
    setarError(null);
    try {
      const data = await getRepoIssues(owner, repo);
      setarIssues(data || []);
      setarIssuesFiltradas(data || []);
    } catch (err) {
      setarError('Erro ao carregar as issues');
    } finally {
      setarLoad(false);
      setarRefresh(false);
    }
  };

  const lidecomAtroca = async (issue) => {
    const newState = issue.state === 'open' ? 'closed' : 'open';
    try {
      const attIssue = await updateIssueState(owner, repo, issue.number, newState);
      setarIssues((prevIssues) =>
        prevIssues.map((i) => (i.id === issue.id ? { ...i, state: attIssue.state } : i))
      );
    } catch (err) {
      alert(`Erro ao alterar o estado da issue: ${err.message}`);
    }
  };

  const lideAtt = async () => {
    setarRefresh(true);
    await fetchIssues();
  };

  const renderLeftActions = () => (
    <View style={styles.leftAction}>
      <Text style={styles.actionText}>Alterar Estado</Text>
    </View>
  );

  const renderRightActions = () => (
    <View style={styles.rightAction}>
      <Text style={styles.actionText}>Ver Detalhes</Text>
    </View>
  );

  const renderIssueItem = ({ item }) => (
    <Swipeable
      renderLeftActions={renderLeftActions}
      onSwipeableLeftOpen={() => lidecomAtroca(item)}
      renderRightActions={renderRightActions}
      onSwipeableRightOpen={() =>
        navigation.navigate('IssueDetails', {
          owner,
          repo,
          issueId: item.number,
        })
      }
    >
      <IssueItem issue={item} />
    </Swipeable>
  );

  if (loading) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color="#0000ff" />
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.container}>
        <Text>{error}</Text>
        <Button title="Tentar novamente" onPress={fetchIssues} />
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.scrollConteudo}>
      <View style={styles.containerdeFiltro}>
        <TextInput
          style={styles.input}
          placeholder="Filtrar por título..."
          value={filter}
          onChangeText={setarFiltro}
        />
        <View style={styles.butaodeOrdem}>
          <Button
            title="Ascendente"
            onPress={() => setarOrdem('asc')}
            color={ordem === 'asc' ? '#007bff' : '#ccc'}
          />
          <Button
            title="Descendente"
            onPress={() => setarOrdem('desc')}
            color={ordem === 'desc' ? '#007bff' : '#ccc'}
          />
        </View>
      </View>

      <Button
        title="Criar Nova Issue"
        onPress={() =>
          navigation.navigate('CreateIssue', { repoOwner: owner, repoName: repo })
        }
      />

      <FlatList
        data={issueFiltradas}
        renderItem={renderIssueItem}
        keyExtractor={(item) => item.id.toString()}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={lideAtt} />}
        style={styles.lista}
      />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollConteudo: {
    padding: 16,
  },
  containerdeFiltro: {
    marginBottom: 16,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 8,
    marginBottom: 8,
  },
  butaodeOrdem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  lista: {
    flexGrow: 0,
  },
  leftAction: {
    backgroundColor: '#34c759',
    justifyContent: 'center',
    flex: 1,
  },
  rightAction: {
    backgroundColor: '#007aff',
    justifyContent: 'center',
    flex: 1,
  },
  actionText: {
    color: '#fff',
    fontSize: 16,
    padding: 20,
  },
});

export default IssuesScreen;
