import { useState, useEffect } from 'react';
import { View, TextInput, Button, StyleSheet, Text, ScrollView } from 'react-native';
import { Picker } from '@react-native-picker/picker';  
import { listarMoedas } from '../api/cambioApi';

export default function FormularioTransacaoScreen({ navigation }) {
  const [descricao, setDescricao] = useState('');
  const [valor, setValor] = useState('');
  const [data, setData] = useState('');
  const [hora, setHora] = useState('');
  const [categoria, setCategoria] = useState('');
  const [tipo, setTipo] = useState('Receita');
  const [moeda, setMoeda] = useState('BRL'); 
  const [moedas, setMoedas] = useState([]);

  useEffect(() => {
    listarMoedas().then(moedasList => {
      setMoedas(moedasList);
    }).catch(error => {
      console.error('Erro ao listar as moedas', error);
    });
  }, []);

  const handleSubmit = () => {
    if (!descricao || !valor || !data || !hora || !categoria) {
      alert("Por favor, preencha todos os campos!");
      return;
    }

    const transacao = {
      descricao,
      valor: parseFloat(valor),
      data,
      hora,
      categoria,
      tipo,
      moeda,
    };

    try {

      fetch('', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(transacao),
      })
      .then(response => response.json())
      .then(responseData => {
        if (responseData) {
          console.log('Transação salva com sucesso!', responseData);
          navigation.navigate('TransacaoList', { newTransacao: responseData });
        } else {
          console.error('Erro ao salvar a transação', responseData);
          alert('Erro ao salvar a transação');
        }
      })
      .catch(error => {
        console.error('Erro de conexão', error);
        alert('Erro de conexão com o servidor');
      });

    } catch (error) {
      console.error('Erro ao salvar transação', error);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.label}>Descrição</Text>
      <TextInput
        style={styles.input}
        value={descricao}
        onChangeText={setDescricao}
        placeholder="Descrição da transação"
      />

      <Text style={styles.label}>Valor</Text>
      <TextInput
        style={styles.input}
        value={valor}
        onChangeText={setValor}
        keyboardType="numeric"
        placeholder="Valor da transação"
      />

      <Text style={styles.label}>Data</Text>
      <TextInput
        style={styles.input}
        value={data}
        onChangeText={setData}
        placeholder="Data (MM-DD-YYYY)"
      />

      <Text style={styles.label}>Hora</Text>
      <TextInput
        style={styles.input}
        value={hora}
        onChangeText={setHora}
        placeholder="Hora (HH:MM)"
      />

      <Text style={styles.label}>Categoria</Text>
      <TextInput
        style={styles.input}
        value={categoria}
        onChangeText={setCategoria}
        placeholder="Categoria da transação"
      />

      <Text style={styles.label}>Tipo</Text>
      <Picker
        selectedValue={tipo}
        onValueChange={(itemValue) => setTipo(itemValue)}
        style={styles.picker}
      >
        <Picker.Item label="Receita" value="Receita" />
        <Picker.Item label="Despesa" value="Despesa" />
      </Picker>

      <Text style={styles.label}>Moeda</Text>
      <Picker
        selectedValue={moeda}
        onValueChange={(itemValue) => setMoeda(itemValue)}
        style={styles.picker}
      >
        {moedas.map((moeda) => (
          <Picker.Item key={moeda.id} label={moeda.nomeFormatado} value={moeda.simbolo} />
        ))}
      </Picker>

      <Button title="Salvar Transação" onPress={handleSubmit} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    justifyContent: 'center',
    flexGrow: 1,
  },
  label: {
    marginBottom: 5,
    fontSize: 16,
  },
  input: {
    height: 40,
    borderColor: '#ccc',
    borderWidth: 1,
    marginBottom: 20,
    paddingLeft: 8,
  },
  picker: {
    height: 50,
    marginBottom: 20,
  },
});
