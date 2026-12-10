import { StyleSheet, Text, View } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { colors } from '../theme/colors';

export default function BoletoCard({ dueDate, amount, message }) {
  return (
    <View style={styles.card}>
      <View style={styles.row}>
        <View style={styles.iconWrap}>
          <View style={styles.doc}>
            <MaterialCommunityIcons name="barcode" size={26} color={colors.textMuted} />
          </View>
          <View style={styles.alert}>
            <Text style={styles.alertText}>!</Text>
          </View>
        </View>
        <View>
          <Text style={styles.title}>Boleto vence em {dueDate}</Text>
          <Text style={styles.amount}>Valor: {amount}</Text>
        </View>
      </View>
      <Text style={styles.message}>{message}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.white,
    borderRadius: 18,
    padding: 20,
    marginHorizontal: 18,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    marginBottom: 14,
  },
  iconWrap: {
    width: 44,
    height: 44,
  },
  doc: {
    width: 36,
    height: 42,
    backgroundColor: '#E4E5E8',
    borderTopLeftRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    borderLeftWidth: 4,
    borderLeftColor: colors.orange,
  },
  alert: {
    position: 'absolute',
    right: 0,
    top: -6,
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: colors.warning,
    alignItems: 'center',
    justifyContent: 'center',
  },
  alertText: {
    fontWeight: '900',
    fontSize: 12,
    color: colors.text,
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.textMuted,
  },
  amount: {
    fontSize: 15,
    color: colors.textMuted,
    marginTop: 4,
  },
  message: {
    fontSize: 16,
    color: colors.textMuted,
    lineHeight: 22,
  },
});
