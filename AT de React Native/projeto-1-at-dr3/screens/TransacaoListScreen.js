import  { useState, useEffect } from 'react';
import { View, FlatList, Alert, StyleSheet, Button, TextInput, Text, Dimensions } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import TransacaoItemList from '../components/TransacaoItemList';
import { listarMoedas } from '../api/cambioApi';

export default function TransacaoListScreen({ navigation, route }) {
  const [transacoes, setTransacoes] = useState([]);
  const [ordenarPor, setOrdenarPor] = useState('data');
  const [filtro, setFiltro] = useState('');
  const [moedas, setMoedas] = useState([]);
  const [cotacoes, setCotacoes] = useState({});
  const isPortrait = Dimensions.get('window').height > Dimensions.get('window').width;

 
  const transacoesFixas = [
    { id: 1, descricao: 'Compra Mercado', valor: 200.00, data: '2024-12-01', hora: '10:00', categoria: 'Alimentação', tipo: 'Despesa', moeda: 'BRL' },
    { id: 2, descricao: 'Venda Produto', valor: 350.00, data: '2024-12-02', hora: '15:30', categoria: 'Venda', tipo: 'Receita', moeda: 'BRL' },
    { id: 3, descricao: 'Pagamento Freelance', valor: 500.00, data: '2024-12-03', hora: '08:00', categoria: 'Trabalho', tipo: 'Receita', moeda: 'USD' }
  ];

  const fetchMoedas = async () => {
    const moedasLista = await listarMoedas();
    setMoedas(moedasLista);
  };

  const fetchCotacaoMoeda = async (moeda, data) => {
    const cotacao = await obterCotacaoMoeda(moeda, data);
    if (cotacao) {
      setCotacoes(prevCotacoes => ({
        ...prevCotacoes,
        [moeda]: cotacao.valorCompra,
      }));
    }
  };

  useEffect(() => {
    setTransacoes(transacoesFixas);
    fetchMoedas();
  }, []);

  useEffect(() => {
    transacoes.forEach((transacao) => {
      if (!cotacoes[transacao.moeda]) {
        fetchCotacaoMoeda(transacao.moeda, transacao.data);
      }
    });
  }, [transacoes, cotacoes]);

  const handleDelete = (id) => {
    Alert.alert('Excluir', 'Você tem certeza que deseja excluir esta transação?', [
      {
        text: 'Cancelar',
        style: 'cancel',
      },
      {
        text: 'Excluir',
        onPress: () => {
          setTransacoes(transacoes.filter((item) => item.id !== id));
        },
      },
    ]);
  };

  const handleEdit = (transacao) => {
    navigation.navigate('EditarTransacaoScreen', { transacao });
  };

  const handleAddTransacao = () => {
    navigation.navigate('FormularioTransacao');
  };

  const ordenarTransacoes = (transacoes) => {
    return transacoes.sort((a, b) => {
      if (a[ordenarPor] < b[ordenarPor]) return -1;
      if (a[ordenarPor] > b[ordenarPor]) return 1;
      return 0;
    });
  };

  const filtrarTransacoes = (transacoes) => {
    return transacoes.filter((transacao) =>
      transacao.descricao.toLowerCase().includes(filtro.toLowerCase())
    );
  };

  const transacoesFiltradas = filtrarTransacoes(ordenarTransacoes(transacoes));

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="Buscar transação"
        value={filtro}
        onChangeText={setFiltro}
      />
      <Picker selectedValue={ordenarPor} onValueChange={setOrdenarPor} style={styles.picker}>
        <Picker.Item label="Data" value="data" />
        <Picker.Item label="Categoria" value="categoria" />
        <Picker.Item label="Valor" value="valor" />
      </Picker>

      <FlatList
        data={transacoesFiltradas}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <TransacaoItemList
            transacao={item}
            onDelete={handleDelete}
            onEdit={handleEdit}
            cotacao={cotacoes[item.moeda]}
          />
        )}
      />

      <Button title="Adicionar Transação" onPress={handleAddTransacao} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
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
