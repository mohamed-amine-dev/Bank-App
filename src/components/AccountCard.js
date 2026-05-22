import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { colors } from '../theme/colors';

const TYPE_ICONS = {
  courant:       '\u{1F4B3}',
  epargne:       '\u{1F3E6}',
  professionnel: '\u{1F4BC}',
};

export default function AccountCard({ account, onPress }) {
  const isPositive = account.balance > 0;
  const isLow = account.balance > 0 && account.balance < 1000;

  return (
    <TouchableOpacity
      style={styles.card}
      onPress={onPress}
      activeOpacity={0.75}
    >
      <View style={styles.header}>
        <Text style={styles.icon}>{TYPE_ICONS[account.type] || '\u{1F3E6}'}</Text>
        <View style={styles.headerText}>
          <Text style={styles.label}>{account.label}</Text>
          <Text style={styles.iban}>{account.iban}</Text>
        </View>
      </View>

      <View style={styles.divider} />

      <View style={styles.balanceRow}>
        <Text style={styles.balanceLabel}>Solde disponible</Text>
        <View style={styles.balanceRight}>
          {isLow && <Text style={styles.warningBadge}>!</Text>}
          <Text style={[
            styles.balance,
            { color: isPositive ? colors.success : colors.danger }
          ]}>
            {account.balance.toLocaleString('fr-FR', {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2,
            })} MAD
          </Text>
        </View>
      </View>

      <Text style={styles.txCount}>
        {account.transactions.length} opération(s) enregistrée(s)
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.card,
    borderRadius:    16,
    padding:         20,
    marginHorizontal: 16,
    marginVertical:   8,
    shadowColor:     '#000',
    shadowOffset:    { width: 0, height: 3 },
    shadowOpacity:   0.10,
    shadowRadius:    6,
    elevation:       4,
    borderLeftWidth: 5,
    borderLeftColor: colors.primary,
  },
  header: {
    flexDirection:  'row',
    alignItems:     'center',
    marginBottom:   12,
  },
  icon: {
    fontSize: 28,
    marginRight: 12,
  },
  headerText: {
    flex: 1,
  },
  label: {
    fontSize:   17,
    fontWeight: '700',
    color:      colors.text,
  },
  iban: {
    fontSize: 11,
    color:    colors.textLight,
    marginTop: 2,
  },
  divider: {
    height:          1,
    backgroundColor: colors.border,
    marginBottom:    12,
  },
  balanceRow: {
    flexDirection:  'row',
    justifyContent: 'space-between',
    alignItems:     'center',
  },
  balanceLabel: {
    fontSize: 13,
    color:    colors.textLight,
  },
  balanceRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  balance: {
    fontSize:   20,
    fontWeight: '800',
  },
  warningBadge: {
    backgroundColor: colors.warning,
    color: '#fff',
    fontWeight: '800',
    fontSize: 12,
    width: 20,
    height: 20,
    borderRadius: 10,
    textAlign: 'center',
    lineHeight: 20,
    marginRight: 6,
    overflow: 'hidden',
  },
  txCount: {
    fontSize:  11,
    color:     colors.textLight,
    marginTop: 10,
    textAlign: 'right',
  },
});
