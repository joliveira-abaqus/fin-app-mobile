import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Feather } from '@expo/vector-icons';
import FiatLogo from './FiatLogo';
import { colors } from '../theme/colors';

export default function VehicleItem({ vehicle, onDelete }) {
  return (
    <View style={styles.row}>
      <View style={styles.logo}>
        <FiatLogo />
      </View>
      <View style={styles.info}>
        <Text style={styles.model}>{vehicle.model}</Text>
        <Text style={styles.plate}>{vehicle.plate}</Text>
      </View>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`Excluir ${vehicle.model} ${vehicle.plate}`}
        testID={`delete-vehicle-${vehicle.id}`}
        hitSlop={12}
        onPress={() => onDelete(vehicle.id)}
      >
        <Feather name="trash" size={24} color={colors.textMuted} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 20,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  logo: {
    width: 64,
  },
  info: {
    flex: 1,
  },
  model: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.textMuted,
  },
  plate: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.textMuted,
    marginTop: 4,
  },
});
