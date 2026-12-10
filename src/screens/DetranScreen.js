import { useCallback, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Toast from '../components/Toast';
import VehicleItem from '../components/VehicleItem';
import { vehicles as initialVehicles } from '../mocks/vehicles';
import { colors } from '../theme/colors';

export default function DetranScreen({ navigation }) {
  const insets = useSafeAreaInsets();
  const [vehicles, setVehicles] = useState(initialVehicles);
  const [toast, setToast] = useState('');
  const hideToast = useCallback(() => setToast(''), []);

  const removeVehicle = (id) => setVehicles((list) => list.filter((v) => v.id !== id));

  return (
    <View style={[styles.root, { paddingTop: insets.top }]}>
      <StatusBar style="dark" />
      <View style={styles.topBar}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Voltar"
          testID="detran-back"
          hitSlop={12}
          onPress={() => navigation.goBack()}
        >
          <Feather name="chevron-left" size={30} color={colors.text} />
        </Pressable>
        <Feather name="help-circle" size={28} color={colors.text} />
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>
          Encontramos veículos que você pode querer gerenciar aqui no app
        </Text>
        <Text style={styles.subtitle}>
          Continue para consultar ou pagar tributos destes veículos. Se não reconhecer algum, é só
          excluir!
        </Text>

        <View style={styles.list}>
          {vehicles.map((vehicle) => (
            <VehicleItem key={vehicle.id} vehicle={vehicle} onDelete={removeVehicle} />
          ))}
          {vehicles.length === 0 ? (
            <Text style={styles.empty}>Nenhum veículo na lista.</Text>
          ) : null}
        </View>
      </ScrollView>

      <View style={[styles.footer, { paddingBottom: insets.bottom + 16 }]}>
        <Pressable
          accessibilityRole="button"
          testID="detran-continue"
          onPress={() =>
            setToast(
              `Protótipo: continuar com ${vehicles.length} veículo(s) não está disponível.`,
            )
          }
          style={({ pressed }) => [styles.primary, pressed && styles.pressed]}
        >
          <Text style={styles.primaryText}>Continuar com esses veículos</Text>
        </Pressable>
        <Pressable
          accessibilityRole="button"
          testID="detran-add"
          onPress={() => setToast('Protótipo: adicionar novo veículo não está disponível.')}
          style={({ pressed }) => [styles.secondary, pressed && styles.pressed]}
        >
          <Text style={styles.secondaryText}>Adicionar novo veículo</Text>
        </Pressable>
      </View>

      <Toast message={toast} onHide={hideToast} bottom={insets.bottom + 170} />
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.white,
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 18,
    paddingVertical: 14,
  },
  content: {
    paddingHorizontal: 22,
    paddingBottom: 24,
  },
  title: {
    fontSize: 26,
    fontWeight: '700',
    color: colors.text,
    lineHeight: 34,
    marginTop: 12,
  },
  subtitle: {
    fontSize: 16,
    color: colors.textMuted,
    lineHeight: 24,
    marginTop: 10,
  },
  list: {
    marginTop: 36,
  },
  empty: {
    fontSize: 15,
    color: colors.textMuted,
    paddingVertical: 20,
  },
  footer: {
    paddingHorizontal: 22,
    paddingTop: 12,
    gap: 12,
  },
  primary: {
    backgroundColor: colors.blue,
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
  },
  primaryText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: '600',
  },
  secondary: {
    borderWidth: 1.5,
    borderColor: colors.orangeDark,
    borderRadius: 12,
    paddingVertical: 15,
    alignItems: 'center',
  },
  secondaryText: {
    color: colors.orangeDark,
    fontSize: 16,
    fontWeight: '600',
  },
  pressed: {
    opacity: 0.8,
  },
});
