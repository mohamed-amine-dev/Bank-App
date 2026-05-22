import React, { useState, useCallback } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Text } from 'react-native';

import { initialAccounts } from './src/data/accounts';
import { colors } from './src/theme/colors';

import DashboardScreen     from './src/screens/DashboardScreen';
import AccountDetailScreen from './src/screens/AccountDetailScreen';
import TransferScreen      from './src/screens/TransferScreen';
import HistoryScreen       from './src/screens/HistoryScreen';

const Tab   = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

function AccountsStack({ accounts, onDebit, onCredit, onTransfer, onReset }) {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle:      { backgroundColor: colors.primary },
        headerTintColor:  '#fff',
        headerTitleStyle: { fontWeight: '700' },
      }}
    >
      <Stack.Screen name="Dashboard" options={{ title: 'Mes Comptes' }}>
        {(props) => (
          <DashboardScreen {...props} accounts={accounts} onReset={onReset} />
        )}
      </Stack.Screen>

      <Stack.Screen name="AccountDetail" options={{ title: 'Détail du Compte' }}>
        {(props) => (
          <AccountDetailScreen
            {...props}
            accounts={accounts}
            onDebit={onDebit}
            onCredit={onCredit}
          />
        )}
      </Stack.Screen>

      <Stack.Screen name="Transfer" options={{ title: 'Virement' }}>
        {(props) => (
          <TransferScreen
            {...props}
            accounts={accounts}
            onTransfer={onTransfer}
          />
        )}
      </Stack.Screen>
    </Stack.Navigator>
  );
}

export default function App() {
  const [accounts, setAccounts] = useState(initialAccounts);

  const handleDebit = useCallback((accountId, amount, label) => {
    let success = false;
    setAccounts(prev =>
      prev.map(acc => {
        if (acc.id !== accountId) return acc;
        if (acc.balance < amount) {
          success = false;
          return acc;
        }
        success = true;
        const newTransaction = {
          id:     'T' + Date.now(),
          type:   'debit',
          amount,
          label,
          date:   new Date().toLocaleDateString('fr-FR'),
        };
        return {
          ...acc,
          balance:      acc.balance - amount,
          transactions: [newTransaction, ...acc.transactions],
        };
      })
    );
    return success;
  }, []);

  const handleCredit = useCallback((accountId, amount, label) => {
    setAccounts(prev =>
      prev.map(acc => {
        if (acc.id !== accountId) return acc;
        const newTransaction = {
          id:     'T' + Date.now(),
          type:   'credit',
          amount,
          label,
          date:   new Date().toLocaleDateString('fr-FR'),
        };
        return {
          ...acc,
          balance:      acc.balance + amount,
          transactions: [newTransaction, ...acc.transactions],
        };
      })
    );
  }, []);

  const handleTransfer = useCallback((fromId, toId, amount, label) => {
    setAccounts(prev =>
      prev.map(acc => {
        if (acc.id === fromId) {
          const newTransaction = {
            id:     'T' + Date.now() + '-out',
            type:   'virement_sortant',
            amount,
            label,
            date:   new Date().toLocaleDateString('fr-FR'),
          };
          return {
            ...acc,
            balance:      acc.balance - amount,
            transactions: [newTransaction, ...acc.transactions],
          };
        }
        if (acc.id === toId) {
          const newTransaction = {
            id:     'T' + Date.now() + '-in',
            type:   'virement_entrant',
            amount,
            label,
            date:   new Date().toLocaleDateString('fr-FR'),
          };
          return {
            ...acc,
            balance:      acc.balance + amount,
            transactions: [newTransaction, ...acc.transactions],
          };
        }
        return acc;
      })
    );
  }, []);

  const handleReset = useCallback((initialData) => {
    setAccounts(initialData);
  }, []);

  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={{
          tabBarActiveTintColor:   colors.primary,
          tabBarInactiveTintColor: colors.textLight,
          tabBarStyle: {
            borderTopColor: colors.border,
            height:         60,
            paddingBottom:  6,
          },
          headerShown: false,
        }}
      >
        <Tab.Screen
          name="AccountsTab"
          options={{
            tabBarLabel: 'Comptes',
            tabBarIcon: ({ color }) => <Text style={{ color, fontSize: 20 }}>{'\u{1F3E6}'}</Text>,
          }}
        >
          {() => (
            <AccountsStack
              accounts={accounts}
              onDebit={handleDebit}
              onCredit={handleCredit}
              onTransfer={handleTransfer}
              onReset={handleReset}
            />
          )}
        </Tab.Screen>

        <Tab.Screen
          name="HistoryTab"
          options={{
            tabBarLabel: 'Historique',
            tabBarIcon: ({ color }) => <Text style={{ color, fontSize: 20 }}>{'\u{1F4CB}'}</Text>,
            headerShown: true,
            headerStyle:      { backgroundColor: colors.primary },
            headerTintColor:  '#fff',
            headerTitleStyle: { fontWeight: '700' },
            title: 'Historique',
          }}
        >
          {() => <HistoryScreen accounts={accounts} />}
        </Tab.Screen>
      </Tab.Navigator>
    </NavigationContainer>
  );
}
