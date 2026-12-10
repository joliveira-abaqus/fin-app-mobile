import { StyleSheet, Text, View } from 'react-native';
import { colors } from '../theme/colors';

// Logo recriado com estilo aproximado (quadrado laranja com texto azul).
export default function ItauLogo({ size = 56 }) {
  return (
    <View
      accessibilityLabel="Logo Itaú"
      style={[styles.box, { width: size, height: size, borderRadius: size * 0.22 }]}
    >
      <Text style={[styles.text, { fontSize: size * 0.36 }]}>itaú</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    backgroundColor: colors.orange,
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    color: colors.blueItau,
    fontWeight: '800',
    letterSpacing: -0.5,
  },
});
