import React, { useEffect, useState } from 'react';
import { View, FlatList, Text, ActivityIndicator, StyleSheet, Button, ScrollView, RefreshControl, TextInput } from 'react-native';
import { getRepos } from '../api/githubApi';
import { useNavigation } from '@react-navigation/native';
import ProgressBar from '../components/ProgressBar';

const ReposScreen = () => {
  const [repos, setarRepos] = useState([]);
  const [reposFiltrados, setarReposFiltrados] = useState([]); 
  const [loading, setarLoad] = useState(true);
  const [refreshing, setarRefresh] = useState(false);
  const [error, setarError] = useState(null);
  const [page, setarPage] = useState(1);
  const [progress, setarProgress] = useState(0);
  const [filter, setarFilter] = useState(''); 
  const [ordem, setarOrdem] = useState('asc'); 
  const navigation = useNavigation();

  const loadRepos = async (reset = false) => {
    setarLoad(true);
    setarProgress(20);

    try {
      const data = await getRepos(reset ? 1 : page);
      setarProgress(60);
      if (data && data.length > 0) {
        if (reset) {
          setarRepos(data);
          setarReposFiltrados(data);
          setarPage(1);
        } else {
          setarRepos((prevRepos) => [...prevRepos, ...data]);
          setarReposFiltrados((prevRepos) => [...prevRepos, ...data]);
        }
      }
      setarProgress(100);
    } catch (err) {
      setarError('Erro ao carregar os repositórios.');
      setarProgress(100);
    } finally {
      setarLoad(false);
      setarRefresh(false);
    }
  };

  useEffect(() => {
    loadRepos();
  }, [page]);

  useEffect(() => {
    const filtered = repos.filter((repo) =>
      repo.name.toLowerCase().includes(filter.toLowerCase())
    );
    setarReposFiltrados(ordem === 'asc' ? filtered : filtered.reverse());
  }, [filter, ordem, repos]);

  const lideRefresh = async () => {
    setarRefresh(true);
    await loadRepos(true); // Recarregar do início
  };

  const carregaMais = () => {
    setarPage((prevPage) => prevPage + 1);
  };

  const renderizaRepo = ({ item }) => (
    <View style={styles.repoItem}>
      <Text style={styles.repoNome}>{item.name}</Text>
      <Text>{item.description}</Text>
      <Button
        title="Ver Detalhes"
        onPress={() =>
          navigation.navigate('RepoDetails', { repoId: `${item.owner.login}/${item.name}` })
        }
      />
    </View>
  );

  if (loading && page === 1) {
    return (
      <View style={styles.container}>
        <ProgressBar progress={progress} />
        <ActivityIndicator size="large" color="#0000ff" />
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.container}>
        <Text style={styles.error}>{error}</Text>
        <Button title="Tentar novamente" onPress={() => loadRepos(true)} />
      </View>
    );
  }

  return (
    <ScrollView
      contentContainerStyle={styles.scrollView}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={lideRefresh} />}
    >
      <ProgressBar progress={progress} />

      <View style={styles.containerFiltrado}>
        <TextInput
          style={styles.input}
          placeholder="Filtrar por nome..."
          value={filter}
          onChangeText={setarFilter}
        />
        <View style={styles.botaodeOrdem}>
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

      <FlatList
        data={reposFiltrados}
        renderItem={renderizaRepo}
        keyExtractor={(item) => item.id.toString()}
        onEndReached={carregaMais}
        onEndReachedThreshold={0.5}
        ListFooterComponent={loading && page > 1 ? <ActivityIndicator size="small" /> : null}
        scrollEnabled={false} 
      />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  scrollView: {
    padding: 16,
  },
  containerFiltrado: {
    marginBottom: 16,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 8,
    marginBottom: 8,
  },
  botaodeOrdem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  repoItem: {
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
  },
  repoNome: {
    fontWeight: 'bold',
    fontSize: 16,
  },
  error: {
    color: 'red',
    textAlign: 'center',
    marginBottom: 20,
  },
});

export default ReposScreen;
