import AsyncStorage from '@react-native-async-storage/async-storage';


export const storeToken = async (token) => {
  try {
    await AsyncStorage.setItem('github_token', token);
  } catch (error) {
    throw new Error('Erro ao salvar o token');
  }
};


export const getToken = async () => {
  try {
    return await AsyncStorage.getItem('github_token');
  } catch (error) {
    throw new Error('Erro ao recuperar o token');
  }
};


export const clearToken = async () => {
  try {
    await AsyncStorage.removeItem('github_token');
  } catch (error) {
    throw new Error('Erro ao remover o token');
  }
};
