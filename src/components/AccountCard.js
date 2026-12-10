import { StyleSheet, Text, View } from 'react-native';
import { Feather } from '@expo/vector-icons';
import ItauLogo from './ItauLogo';
import { colors } from '../theme/colors';

const MASK = '••••';

export default function AccountCard({ balance, availableLimit, visible }) {
  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <ItauLogo size={22} />
        <Text style={styles.title}>Conta corrente</Text>
        <Feather name="chevron-right" size={22} color={colors.textMuted} />
      </View>

      <Text style={styles.label}>Saldo</Text>
      <Text style={styles.value} testID="balance-value">
        {visible ? balance : MASK}
      </Text>

      <View style={styles.divider} />

      <View style={styles.limitRow}>
        <Text style={styles.limitLabel}>Limite disponível</Text>
        <View style={styles.limitValue}>
          <Text style={styles.limitText} testID="limit-value">
            {visible ? availableLimit : MASK}
          </Text>
          <Feather name="chevron-right" size={20} color={colors.textMuted} />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.white,
    borderRadius: 18,
    padding: 22,
    marginHorizontal: 18,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 28,
  },
  title: {
    flex: 1,
    fontSize: 17,
    color: colors.textMuted,
  },
  label: {
    fontSize: 16,
    color: colors.textMuted,
  },
  value: {
    fontSize: 22,
    fontWeight: '700',
    color: colors.text,
    marginTop: 6,
  },
  divider: {
    height: 1,
    backgroundColor: colors.border,
    marginVertical: 20,
  },
  limitRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  limitLabel: {
    fontSize: 18,
    color: colors.textMuted,
  },
  limitValue: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  limitText: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.text,
  },
});
