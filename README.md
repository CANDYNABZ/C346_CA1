# Student Budget Tracker

A React Native app for my C346 CA1. It helps students keep track of their income and expenses and see how much money they have left.

## App features

- View transactions with their description, type, and amount.
- Add a transaction as income or an expense.
- Tap an existing transaction to edit or delete it.
- Tap **View Summary** to see total income, total expenses, and the balance.

The app calculates the balance by subtracting total expenses from total income. For example, $50 of income minus $8 of expenses gives a $42 surplus.

## How to run

From the project folder, run:

```bash
npm install
npx expo start
```

Open the app in Expo Go or press `a` in the Expo terminal to launch it on a running Android emulator.