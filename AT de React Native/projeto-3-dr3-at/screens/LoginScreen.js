import React, { useState } from 'react';
import { View, TextInput, Button, StyleSheet, Text } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { storeToken } from '../utils/tokenStorage';

const LoginScreen = () => {
  const [token, setToken] = useState('');
  const [error, setError] = useState(null);
  const navigation = useNavigation();

  const handleLogin = async () => {
    if (token.trim() === '') {
      setError('Por favor, insira um token válido.');
      return;
    }
    try {
      await storeToken(token);
      navigation.replace('UserInfo');
    } catch (err) {
      setError('Erro ao armazenar o token. Tente novamente.');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Login com GitHub Token</Text>
      <TextInput
        style={styles.input}
        placeholder="Insira seu GitHub Token"
        value={token}
        onChangeText={setToken}
        secureTextEntry
      />
      {error && <Text style={styles.error}>{error}</Text>}
      <Button title="Entrar" onPress={handleLogin} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 16,
  },
  input: {
    height: 40,
    borderColor: '#ccc',
    borderWidth: 1,
    marginBottom: 12,
    paddingLeft: 8,
    fontSize: 16,
  },
  error: {
    color: 'red',
    fontSize: 14,
    marginBottom: 12,
    textAlign: 'center',
  },
});

export default LoginScreen;

