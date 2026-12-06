import { Alert, Button, FlatList, Platform, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { formatAmount, useTransactions } from './Data';

const buttonColor = Platform.OS === 'ios' ? '#FFFFFF' : '#92566B';

export default function Home({ navigation }) {
  const { transactions } = useTransactions();

  const showSummary = () => {
    let totalIncome = 0;
    let totalExpenses = 0;

    for (const transaction of transactions) {
      if (transaction.type === 'Income') {
        totalIncome += transaction.amountInCents;
      } else {
        totalExpenses += transaction.amountInCents;
      }
    }

    const balance = totalIncome - totalExpenses;
    let result = 'Balanced';
    if (balance > 0) {
      result = 'Surplus';
    } else if (balance < 0) {
      result = 'Deficit';
    }

    Alert.alert(
      'Transaction Summary',
      `Total income: ${formatAmount(totalIncome)}\n` +
        `Total expenses: ${formatAmount(totalExpenses)}\n` +
        `Balance: ${formatAmount(balance)} (${result})`
    );
  };

  const renderTransaction = ({ item }) => {
    return (
      <TouchableOpacity
        style={styles.row}
        accessibilityRole="button"
        accessibilityHint="Opens the edit screen"
        onPress={() => navigation.navigate('Edit', { id: item.id })}
      >
        <Text style={styles.details}>
          <Text style={styles.description}>{item.description || 'Transaction'}</Text>
          {' · '}{item.type}{' · '}
          <Text style={styles.amount}>{formatAmount(item.amountInCents)}</Text>
        </Text>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.container} edges={['left', 'right', 'bottom']}>
      <FlatList
        data={transactions}
        renderItem={renderTransaction}
        keyExtractor={(item) => item.id}
        ListEmptyComponent={<Text style={styles.empty}>No transactions yet.</Text>}
      />
      <View style={styles.actions}>
        <View style={styles.button}>
          <Button color={buttonColor} title="Add Transaction" onPress={() => navigation.navigate('Add')} />
        </View>
        <View style={styles.button}>
          <Button color={buttonColor} title="View Summary" onPress={showSummary} />
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FAF0F3',
    paddingTop: 16,
    paddingHorizontal: 16,
  },
  actions: {
    gap: 10,
    paddingVertical: 12,
  },
  button: {
    backgroundColor: '#92566B',
    borderRadius: 4,
  },
  row: {
    backgroundColor: '#FFF9FB',
    borderColor: '#E6CDD6',
    borderWidth: 1,
    padding: 16,
    marginBottom: 10,
    borderRadius: 8,
  },
  details: {
    color: '#34252E',
    fontSize: 16,
  },
  description: {
    fontWeight: '600',
  },
  amount: {
    fontWeight: 'bold',
  },
  empty: {
    color: '#34252E',
    paddingVertical: 12,
  },
});
