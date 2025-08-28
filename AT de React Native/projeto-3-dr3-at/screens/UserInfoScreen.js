import React, { useEffect, useState } from 'react';
import { View, Text, Button, StyleSheet, ActivityIndicator, Image, ScrollView, useWindowDimensions } from 'react-native';
import { getUserInfo } from '../api/githubApi'; 
import { useNavigation } from '@react-navigation/native';

const UserInfoScreen = () => {
  const [userInfo, setarUserInfo] = useState(null);
  const [loading, setarLoad] = useState(true);
  const [error, setarError] = useState(null);
  const navigation = useNavigation();
  const { width, height } = useWindowDimensions(); 

  useEffect(() => {
    const loadUserInfo = async () => {
      try {
        const data = await getUserInfo();
        setarUserInfo(data);
      } catch (err) {
        setarError('Erro ao carregar as informações do usuário.');
      } finally {
        setarLoad(false);
      }
    };

    loadUserInfo();
  }, []);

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
        <Text style={styles.error}>{error}</Text>
      </View>
    );
  }

  const eDeitada = width > height; 

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {userInfo ? (
        <View style={[styles.card, styles.cardNormal]}>
          <Image
            source={{ uri: userInfo.avatar_url }}
            style={eDeitada ? styles.avatarDeitado : styles.avatarRetrato}
          />
          <View style={styles.containerdaInfo}>
            <Text style={styles.userNome}>{userInfo.name}</Text>
            <Text style={styles.userLogin}>@{userInfo.login}</Text>
            <Text style={styles.userBio}>{userInfo.bio}</Text>
            <Text style={styles.userLocal}>{userInfo.location}</Text>

            <Button
              title="Ver Repositórios"
              onPress={() => navigation.navigate('Repos')} 
            />
          </View>
        </View>
      ) : (
        <Text>Informações do usuário não encontradas.</Text>
      )}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
  },
  cardNormal: {
    width: '100%',
    maxWidth: 400,
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 20,
    elevation: 5, 
    shadowColor: '#000', 
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.5,
    flexDirection: 'row', 
    alignItems: 'center',
    justifyContent: 'flex-start',
    marginBottom: 20, 
  },
  
  avatarRetrato: {
    width: 80,
    height: 80,
    borderRadius: 40,
    marginRight: 20,
  },
  
  avatarDeitado: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginRight: 20, 
  },
  containerdaInfo: {
    flex: 1,
    alignItems: 'flex-start', 
    justifyContent: 'center',
  },
  userNome: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  userLogin: {
    fontSize: 18,
    marginVertical: 8,
  },
  userBio: {
    fontSize: 16,
    marginVertical: 4,
    textAlign: 'left', 
  },
  userLocal: {
    fontSize: 16,
    marginVertical: 4,
    textAlign: 'left',
  },
  error: {
    color: 'red',
    textAlign: 'center',
    marginBottom: 20,
  },
});

export default UserInfoScreen;
