import { StyleSheet, Text, View } from 'react-native';
import { Feather, MaterialCommunityIcons } from '@expo/vector-icons';
import { colors } from '../theme/colors';

function ActionCard({ icon, label }) {
  return (
    <View style={styles.card}>
      {icon}
      <Text style={styles.label}>{label}</Text>
    </View>
  );
}

export default function ActionCards() {
  return (
    <View style={styles.row}>
      <ActionCard
        label="Falar com gerente"
        icon={<Feather name="message-square" size={28} color={colors.white} />}
      />
      <ActionCard
        label="Câmbio"
        icon={<MaterialCommunityIcons name="cash-sync" size={30} color={colors.white} />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: 12,
    marginHorizontal: 18,
  },
  card: {
    flex: 1,
    height: 150,
    backgroundColor: colors.orangeDark,
    borderRadius: 18,
    padding: 16,
    justifyContent: 'space-between',
  },
  label: {
    color: colors.white,
    fontSize: 16,
    fontWeight: '700',
  },
});
