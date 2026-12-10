import { StyleSheet, Text } from 'react-native';
import { colors } from '../theme/colors';

// Logo recriado com estilo aproximado (texto vermelho condensado).
export default function FiatLogo() {
  return (
    <Text accessibilityLabel="Logo Fiat" style={styles.text}>
      FIAT
    </Text>
  );
}

const styles = StyleSheet.create({
  text: {
    color: colors.fiatRed,
    fontSize: 20,
    fontWeight: '900',
    letterSpacing: -1,
    transform: [{ scaleY: 1.25 }],
  },
});
