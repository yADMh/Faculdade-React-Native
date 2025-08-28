import { useState } from 'react';
import { View, TextInput, Button, StyleSheet } from 'react-native';

export default function EditarTransacaoScreen({ route, navigation }) {
  const { transacao } = route.params;

  const [descricao, setDescricao] = useState(transacao.descricao);
  const [valor, setValor] = useState(transacao.valor.toString());

  const handleSave = () => {
    console.log('Transação Editada:', descricao, valor);
    navigation.goBack(); 
  };

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        value={descricao}
        onChangeText={setDescricao}
        placeholder="Descrição"
      />
      <TextInput
        style={styles.input}
        value={valor}
        onChangeText={setValor}
        placeholder="Valor"
        keyboardType="numeric"
      />
      <Button title="Salvar" onPress={handleSave} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
  },
  input: {
    height: 40,
    borderColor: '#ccc',
    borderWidth: 1,
    marginBottom: 20,
    paddingLeft: 8,
  },
});
