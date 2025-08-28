import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import TelaAutenticacao from './screens/TelaAutenticacao';
import TransacaoListScreen from './screens/TransacaoListScreen';
import FormularioTransacao from './screens/FormularioTransacaoScreen';
import EditarTransacaoScreen from './screens/EditarTransacaoScreen'; 

const Stack = createStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Autenticacao">
        <Stack.Screen
          name="Autenticacao"
          component={TelaAutenticacao}
          options={{ title: 'Login' }}
        />
        <Stack.Screen
          name="ListaTransacoes"
          component={TransacaoListScreen}
          options={{ title: 'Transações' }}
        />
        <Stack.Screen
          name="FormularioTransacao"
          component={FormularioTransacao}
          options={{ title: 'Nova Transação' }}
        />
        <Stack.Screen
          name="EditarTransacao"
          component={EditarTransacaoScreen} 
          options={{ title: 'Editar Transação' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

