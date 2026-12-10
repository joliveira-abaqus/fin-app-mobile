import { StyleSheet, Text, View } from 'react-native';
import { colors } from '../theme/colors';

// Logo recriado com estilo aproximado (texto vermelho em caixa baixa com sorriso).
export default function IFoodLogo() {
  return (
    <View accessibilityLabel="Logo iFood" style={styles.container}>
      <Text style={styles.text}>iFood</Text>
      <View style={styles.smile} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
  },
  text: {
    color: colors.fiatRed,
    fontSize: 22,
    fontWeight: '900',
    letterSpacing: -0.8,
  },
  smile: {
    width: 28,
    height: 5,
    borderBottomWidth: 2.5,
    borderColor: colors.fiatRed,
    borderBottomLeftRadius: 12,
    borderBottomRightRadius: 12,
    marginTop: -3,
  },
});
