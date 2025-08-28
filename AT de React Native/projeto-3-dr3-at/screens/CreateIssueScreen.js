import React, { useState } from 'react';
import { View, TextInput, Button, StyleSheet, Alert } from 'react-native';
import { createIssue } from '../api/githubApi';

const CreateIssueScreen = ({ route }) => {
  const { repoOwner, repoName } = route.params;

  const [title, setarTitle] = useState('');
  const [body, setarBody] = useState('');

  const lideComoEnvio = async () => {
    if (!title || !body) {
      Alert.alert('Erro', 'Por favor, preencha todos os campos!');
      return;
    }

    try {
      const novaIssue = await createIssue(repoOwner, repoName, title, body);
      console.log('Issue criada com sucesso:', novaIssue);
      Alert.alert('Sucesso', 'Issue criada com sucesso!');
    } catch (error) {
      console.error('Erro ao criar issue:', error);

      const errorMessage = error.response
        ? error.response.data.message
        : error.message;

      Alert.alert(
        'Erro',
        `Erro ao criar issue: ${errorMessage || 'Erro desconhecido'}`
      );
    }
  };

  return (
    <View style={styles.container}>
      <TextInput
        placeholder="Título"
        value={title}
        onChangeText={setarTitle}
        style={styles.input}
      />
      <TextInput
        placeholder="Descrição"
        value={body}
        onChangeText={setarBody}
        style={[styles.input, { height: 80 }]}
        multiline
      />
      <Button title="Criar Issue" onPress={lideComoEnvio} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    justifyContent: 'center',
  },
  input: {
    height: 40,
    borderColor: '#ddd',
    borderWidth: 1,
    marginBottom: 12,
    paddingLeft: 8,
  },
});

export default CreateIssueScreen;
