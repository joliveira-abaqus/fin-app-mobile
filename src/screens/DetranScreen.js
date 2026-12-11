import { useCallback, useState } from 'react';
import {
  ActivityIndicator,
  Pressable,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { Feather } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import AddVehicleModal from '../components/AddVehicleModal';
import Toast from '../components/Toast';
import VehicleItem from '../components/VehicleItem';
import useVehicles from '../hooks/useVehicles';
import { user } from '../mocks/user';
import { colors } from '../theme/colors';

export default function DetranScreen({ navigation }) {
  const insets = useSafeAreaInsets();
  const { data: vehicles, loading, refreshing, error, refresh, retry, add, remove } =
    useVehicles(user.cpf);
  const [toast, setToast] = useState('');
  const [addVisible, setAddVisible] = useState(false);
  const hideToast = useCallback(() => setToast(''), []);

  const removeVehicle = async (id) => {
    try {
      await remove(id);
    } catch (err) {
      setToast(err?.message || 'Não foi possível excluir o veículo.');
    }
  };

  const addVehicle = async (plate, renavam) => {
    await add(plate, renavam);
    setToast(`Veículo ${plate} adicionado.`);
  };

  const showList = !loading && !error;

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

      <ScrollView
        contentContainerStyle={styles.content}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={refresh} />}
      >
        <Text style={styles.title}>
          Encontramos veículos que você pode querer gerenciar aqui no app
        </Text>
        <Text style={styles.subtitle}>
          Continue para consultar ou pagar tributos destes veículos. Se não reconhecer algum, é só
          excluir!
        </Text>

        {loading ? (
          <View style={styles.state} testID="detran-loading">
            <ActivityIndicator size="large" color={colors.orange} />
            <Text style={styles.stateText}>Buscando seus veículos no Detran…</Text>
          </View>
        ) : null}

        {!loading && error ? (
          <View style={styles.state} testID="detran-error">
            <Feather name="alert-circle" size={32} color={colors.fiatRed} />
            <Text style={styles.stateText} accessibilityLiveRegion="polite">
              {error.message || 'Não foi possível carregar seus veículos.'}
            </Text>
            <Pressable
              accessibilityRole="button"
              testID="detran-retry"
              onPress={retry}
              style={({ pressed }) => [styles.retry, pressed && styles.pressed]}
            >
              <Text style={styles.secondaryText}>Tentar novamente</Text>
            </Pressable>
          </View>
        ) : null}

        {showList ? (
          <View style={styles.list}>
            {vehicles.map((vehicle) => (
              <VehicleItem key={vehicle.id} vehicle={vehicle} onDelete={removeVehicle} />
            ))}
            {vehicles.length === 0 ? (
              <Text style={styles.empty}>Nenhum veículo na lista.</Text>
            ) : null}
          </View>
        ) : null}
      </ScrollView>

      <View style={[styles.footer, { paddingBottom: insets.bottom + 16 }]}>
        <Pressable
          accessibilityRole="button"
          testID="detran-continue"
          disabled={!showList || vehicles.length === 0}
          onPress={() => navigation.navigate('DetranTaxes', { vehicles })}
          style={({ pressed }) => [
            styles.primary,
            (!showList || vehicles.length === 0) && styles.primaryDisabled,
            pressed && styles.pressed,
          ]}
        >
          <Text style={styles.primaryText}>Continuar com esses veículos</Text>
        </Pressable>
        <Pressable
          accessibilityRole="button"
          testID="detran-add"
          disabled={loading}
          onPress={() => setAddVisible(true)}
          style={({ pressed }) => [styles.secondary, pressed && styles.pressed]}
        >
          <Text style={styles.secondaryText}>Adicionar novo veículo</Text>
        </Pressable>
      </View>

      <AddVehicleModal
        visible={addVisible}
        onClose={() => setAddVisible(false)}
        onSubmit={addVehicle}
      />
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
  state: {
    alignItems: 'center',
    paddingVertical: 48,
    gap: 14,
  },
  stateText: {
    fontSize: 15,
    color: colors.textMuted,
    textAlign: 'center',
    lineHeight: 22,
  },
  retry: {
    borderWidth: 1.5,
    borderColor: colors.orangeDark,
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 24,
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
  primaryDisabled: {
    backgroundColor: colors.disabled,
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
