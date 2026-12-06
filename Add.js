import { useTransactions } from './Data';
import TransactionForm from './components/TransactionForm';

export default function Add({ navigation }) {
  const { addTransaction } = useTransactions();

  return (
    <TransactionForm
      onSave={(description, amountInCents, type) => {
        addTransaction(description, amountInCents, type);
        navigation.goBack();
      }}
    />
  );
}
