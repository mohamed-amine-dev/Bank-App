import React, { useState } from 'react';
import {
  View, Text, StyleSheet, TextInput,
  TouchableOpacity, Alert, KeyboardAvoidingView, Platform, ScrollView
} from 'react-native';
import { colors } from '../theme/colors';

export default function TransferScreen({ route, navigation, accounts, onTransfer }) {
  const { fromAccountId } = route.params;
  const sourceAccount = accounts.find(a => a.id === fromAccountId);

  const [toAccountId, setToAccountId] = useState(null);
  const [amount, setAmount] = useState('');
  const [label, setLabel] = useState('');

  const destAccounts = accounts.filter(a => a.id !== fromAccountId);

  if (!sourceAccount) {
    return (
      <View style={styles.container}>
        <Text style={{ padding: 20, color: colors.text }}>Compte source introuvable.</Text>
      </View>
    );
  }

  const handleTransfer = () => {
    const numAmount = parseFloat(amount);

    if (!toAccountId) {
      Alert.alert('Compte destinataire', 'Veuillez sélectionner un compte destinataire.');
      return;
    }
    if (!label.trim()) {
      Alert.alert('Champ manquant', 'Veuillez saisir un libellé.');
      return;
    }
    if (isNaN(numAmount) || numAmount <= 0) {
      Alert.alert('Montant invalide', 'Veuillez saisir un montant positif.');
      return;
    }
    if (numAmount > sourceAccount.balance) {
      Alert.alert(
        'Solde insuffisant',
        `Le solde du compte source est de ${sourceAccount.balance.toLocaleString('fr-FR')} MAD. Virement impossible.`
      );
      return;
    }

    const destAccount = accounts.find(a => a.id === toAccountId);

    Alert.alert(
      'Confirmer le Virement',
      `De: ${sourceAccount.label}\nVers: ${destAccount.label}\nMontant: ${numAmount.toLocaleString('fr-FR')} MAD\nLibellé: "${label}"`,
      [
        { text: 'Annuler', style: 'cancel' },
        {
          text: 'Confirmer',
          onPress: () => {
            onTransfer(fromAccountId, toAccountId, numAmount, label);
            navigation.goBack();
          },
        },
      ]
    );
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>Compte source</Text>
          <View style={styles.accountInfo}>
            <Text style={styles.accountName}>{sourceAccount.label}</Text>
            <Text style={styles.accountBalance}>
              Solde: {sourceAccount.balance.toLocaleString('fr-FR', { minimumFractionDigits: 2 })} MAD
            </Text>
          </View>
        </View>

        <View style={styles.divider} />

        <View style={styles.section}>
          <Text style={styles.sectionLabel}>Compte destinataire</Text>
          <View style={styles.destList}>
            {destAccounts.map(acc => (
              <TouchableOpacity
                key={acc.id}
                style={[
                  styles.destItem,
                  toAccountId === acc.id && styles.destItemSelected,
                ]}
                onPress={() => setToAccountId(acc.id)}
              >
                <Text style={[
                  styles.destItemLabel,
                  toAccountId === acc.id && styles.destItemLabelSelected,
                ]}>
                  {acc.label}
                </Text>
                <Text style={styles.destItemIban}>{acc.iban}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionLabel}>Détails du virement</Text>
          <TextInput
            style={styles.input}
            placeholder="Libellé du virement"
            value={label}
            onChangeText={setLabel}
            placeholderTextColor={colors.textLight}
          />
          <TextInput
            style={styles.input}
            placeholder="Montant en MAD"
            value={amount}
            onChangeText={setAmount}
            keyboardType="decimal-pad"
            placeholderTextColor={colors.textLight}
          />
        </View>

        <TouchableOpacity
          style={[styles.submitBtn, { backgroundColor: colors.primary }]}
          onPress={handleTransfer}
        >
          <Text style={styles.submitBtnText}>Effectuer le virement</Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container:   { flex: 1, backgroundColor: colors.background },
  scrollContent: { padding: 16, paddingBottom: 40 },
  section: {
    marginBottom: 20,
  },
  sectionLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: colors.textLight,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
    marginBottom: 10,
  },
  accountInfo: {
    backgroundColor: colors.card,
    borderRadius: 12,
    padding: 16,
    borderLeftWidth: 4,
    borderLeftColor: colors.primary,
  },
  accountName: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.text,
  },
  accountBalance: {
    fontSize: 13,
    color: colors.textLight,
    marginTop: 4,
  },
  divider: {
    height: 1,
    backgroundColor: colors.border,
    marginVertical: 4,
  },
  destList: {
    gap: 8,
  },
  destItem: {
    backgroundColor: colors.card,
    borderRadius: 12,
    padding: 14,
    borderWidth: 2,
    borderColor: colors.border,
  },
  destItemSelected: {
    borderColor: colors.primary,
    backgroundColor: colors.primary + '08',
  },
  destItemLabel: {
    fontSize: 15,
    fontWeight: '600',
    color: colors.text,
  },
  destItemLabelSelected: {
    color: colors.primary,
  },
  destItemIban: {
    fontSize: 11,
    color: colors.textLight,
    marginTop: 2,
  },
  input: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
    color: colors.text,
    marginBottom: 10,
    backgroundColor: colors.card,
  },
  submitBtn: {
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 8,
  },
  submitBtnText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 16,
  },
});
