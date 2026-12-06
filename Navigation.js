import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';
import { TransactionProvider } from './Data';
import Home from './Home';
import Add from './Add';
import Edit from './Edit';

const Stack = createNativeStackNavigator();

export default function Navigation() {
  return (
    <TransactionProvider>
      <StatusBar style="dark" />
      <NavigationContainer>
        <Stack.Navigator
          id="Transactions"
          initialRouteName="Home"
          screenOptions={{
            headerStyle: { backgroundColor: '#FAF0F3' },
            headerTintColor: '#34252E',
            headerShadowVisible: false,
          }}
        >
          <Stack.Screen name="Home" component={Home} options={{ title: 'Expense and Income Manager' }} />
          <Stack.Screen name="Add" component={Add} options={{ title: 'Add Transaction' }} />
          <Stack.Screen name="Edit" component={Edit} options={{ title: 'Edit Transaction' }} />
        </Stack.Navigator>
      </NavigationContainer>
    </TransactionProvider>
  );
}
