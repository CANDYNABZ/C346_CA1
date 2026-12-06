import { Picker } from '@react-native-picker/picker';
import { useState } from 'react';
import { Alert, Button, Platform, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const buttonColor = Platform.OS === 'ios' ? '#FFFFFF' : '#92566B';
const deleteColor = Platform.OS === 'ios' ? '#FFFFFF' : '#34252E';

export default function TransactionForm({ transaction = undefined, onSave, onDelete = undefined }) {
  const [description, setDescription] = useState(transaction?.description ?? '');
  const [amount, setAmount] = useState(
    transaction ? (transaction.amountInCents / 100).toFixed(2) : ''
  );
  const [type, setType] = useState(transaction?.type ?? 'Income');

  const save = () => {
    const trimmedDescription = description.trim();
    if (!trimmedDescription) {
      Alert.alert('Description required', 'Enter a description for this transaction.');
      return;
    }

    const text = amount.trim().replace(',', '.');
    // Accept a positive dollar amount with up to two decimal places.
    const [dollars, cents = ''] = text.split('.');
    const amountInCents = Number(dollars) * 100 + Number(cents.padEnd(2, '0'));
    if (
      !/^\d*(\.\d{0,2})?$/.test(text) ||
      !Number.isSafeInteger(amountInCents) ||
      amountInCents <= 0
    ) {
      Alert.alert('Invalid amount', 'Enter an amount greater than $0 with up to two decimal places.');
      return;
    }

    onSave(trimmedDescription, amountInCents, type);
  };

  return (
    <SafeAreaView style={styles.container} edges={['left', 'right', 'bottom']}>
      <ScrollView contentContainerStyle={styles.form} keyboardShouldPersistTaps="handled">
        <Text style={styles.label}>Description</Text>
        <TextInput
          style={styles.input}
          accessibilityLabel="Description"
          placeholder="e.g. Lunch or Allowance"
          placeholderTextColor="#92566B"
          value={description}
          onChangeText={(text) => setDescription(text)}
        />

        <Text style={styles.label}>Amount ($)</Text>
        <TextInput
          style={styles.input}
          accessibilityLabel="Amount in dollars"
          keyboardType="decimal-pad"
          placeholder="0.00"
          placeholderTextColor="#92566B"
          value={amount}
          onChangeText={(text) => setAmount(text)}
        />

        <Text style={styles.label}>Transaction type</Text>
        <View style={styles.picker}>
          <Picker
            accessibilityLabel="Transaction type"
            style={styles.pickerText}
            dropdownIconColor="#34252E"
            selectedValue={type}
            onValueChange={(value) => setType(value)}
          >
            <Picker.Item label="Income" value="Income" />
            <Picker.Item label="Expense" value="Expense" />
          </Picker>
        </View>

        <View style={styles.actions}>
          <View style={styles.action}>
            <Button color={buttonColor} title={transaction ? 'Save' : 'Add Transaction'} onPress={save} />
          </View>
          {onDelete && (
            <View style={[styles.action, styles.deleteAction]}>
              <Button color={deleteColor} title="Delete" onPress={onDelete} />
            </View>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FAF0F3',
  },
  form: {
    padding: 16,
  },
  label: {
    color: '#34252E',
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#FFF9FB',
    borderColor: '#E6CDD6',
    color: '#34252E',
    borderWidth: 1,
    borderRadius: 8,
    fontSize: 18,
    minHeight: 48,
    paddingHorizontal: 12,
    marginBottom: 16,
  },
  picker: {
    backgroundColor: '#FFF9FB',
    borderColor: '#E6CDD6',
    borderWidth: 1,
    borderRadius: 8,
  },
  pickerText: {
    color: '#34252E',
  },
  actions: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 20,
  },
  action: {
    flex: 1,
    backgroundColor: '#92566B',
    borderRadius: 4,
  },
  deleteAction: {
    backgroundColor: '#34252E',
  },
});
