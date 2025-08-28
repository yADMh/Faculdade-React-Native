import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Swipeable } from 'react-native-gesture-handler';

export default function TransacaoItemList({ transacao, onDelete, onEdit }) {
  
  
  const renderLeftActions = () => (
    <TouchableOpacity style={styles.deleteButton} onPress={() => onDelete(transacao.id)}>
      <Text style={styles.actionText}>Excluir</Text>
    </TouchableOpacity>
  );

  
  const renderRightActions = () => (
    <TouchableOpacity style={styles.editButton} onPress={() => onEdit(transacao)}>
      <Text style={styles.actionText}>Editar</Text>
    </TouchableOpacity>
  );

  return (
    <Swipeable
      renderLeftActions={renderLeftActions} 
      renderRightActions={renderRightActions} 
    >
      <View style={styles.itemContainer}>
        <Text style={styles.text}>{transacao.descricao}</Text>
        <Text style={styles.text}>R$ {transacao.valor}</Text>
        <Text style={styles.text}>{transacao.data}</Text>
      </View>
    </Swipeable>
  );
}

const styles = StyleSheet.create({
  itemContainer: {
    backgroundColor: '#fff',
    padding: 15,
    borderBottomWidth: 1,
    borderColor: '#ccc',
  },
  text: {
    fontSize: 16,
  },
  actionsContainer: {
    flexDirection: 'row',
    backgroundColor: 'transparent',
    justifyContent: 'flex-end',
    alignItems: 'center',
    padding: 10,
  },
  editButton: {
    backgroundColor: '#4CAF50',
    padding: 15,
    marginRight: 5,
    borderRadius: 5,
  },
  deleteButton: {
    backgroundColor: '#f44336',
    padding: 15,
    borderRadius: 5,
  },
  actionText: {
    color: '#fff',
    fontWeight: 'bold',
  },
});
