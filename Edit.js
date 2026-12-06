import { Alert, Text } from 'react-native';
import { useTransactions } from './Data';
import TransactionForm from './components/TransactionForm';

export default function Edit({ navigation, route }) {
  const { id } = route.params;
  const { transactions, editTransaction, deleteTransaction } = useTransactions();
  const transaction = transactions.find((item) => item.id === id);

  if (!transaction) {
    return <Text>Transaction was not found.</Text>;
  }

  const confirmDelete = () => {
    Alert.alert('Delete transaction?', 'This will remove the transaction from the list.', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: () => {
          deleteTransaction(transaction.id);
          navigation.goBack();
        },
      },
    ]);
  };

  return (
    <TransactionForm
      key={transaction.id}
      transaction={transaction}
      onSave={(description, amountInCents, type) => {
        editTransaction(transaction.id, description, amountInCents, type);
        navigation.goBack();
      }}
      onDelete={confirmDelete}
    />
  );
}
