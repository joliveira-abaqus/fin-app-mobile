import { useCallback, useEffect, useMemo, useState } from 'react';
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
import Toast from '../components/Toast';
import { fetchVehicleTaxes } from '../services/detranApi';
import { colors } from '../theme/colors';

const currency = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });

function formatDate(iso) {
  if (!iso) return '';
  const [y, m, d] = String(iso).slice(0, 10).split('-');
  return d && m && y ? `${d}/${m}/${y}` : String(iso);
}

const isPaid = (tax) => String(tax.status).toLowerCase() === 'paid';

export default function DetranTaxesScreen({ navigation, route }) {
  const insets = useSafeAreaInsets();
  const vehicles = useMemo(() => route.params?.vehicles ?? [], [route.params?.vehicles]);
  // Placas repetidas consultam a API uma vez só.
  const plates = useMemo(() => [...new Set(vehicles.map((v) => v.plate))], [vehicles]);

  const [results, setResults] = useState({});
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [toast, setToast] = useState('');
  const hideToast = useCallback(() => setToast(''), []);

  const load = useCallback(
    async ({ isRefresh = false, signal } = {}) => {
      if (isRefresh) setRefreshing(true);
      else setLoading(true);
      const settled = await Promise.allSettled(
        plates.map((plate) => fetchVehicleTaxes(plate, { signal })),
      );
      if (signal?.aborted) return;
      const next = {};
      settled.forEach((result, i) => {
        next[plates[i]] =
          result.status === 'fulfilled'
            ? { taxes: result.value, error: null }
            : { taxes: [], error: result.reason };
      });
      setResults(next);
      setLoading(false);
      setRefreshing(false);
    },
    [plates],
  );

  useEffect(() => {
    const controller = new AbortController();
    load({ signal: controller.signal });
    return () => controller.abort();
  }, [load]);

  const totalPending = Object.values(results)
    .flatMap((r) => r.taxes)
    .filter((t) => !isPaid(t))
    .reduce((sum, t) => sum + (Number(t.amount) || 0), 0);

  return (
    <View style={[styles.root, { paddingTop: insets.top }]}>
      <StatusBar style="dark" />
      <View style={styles.topBar}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Voltar"
          testID="taxes-back"
          hitSlop={12}
          onPress={() => navigation.goBack()}
        >
          <Feather name="chevron-left" size={30} color={colors.text} />
        </Pressable>
      </View>

      <ScrollView
        contentContainerStyle={styles.content}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={() => load({ isRefresh: true })} />
        }
      >
        <Text style={styles.title}>Tributos dos seus veículos</Text>
        <Text style={styles.subtitle}>IPVA, licenciamento e multas consultados no Detran.</Text>

        {loading ? (
          <View style={styles.state} testID="taxes-loading">
            <ActivityIndicator size="large" color={colors.orange} />
            <Text style={styles.stateText}>Consultando tributos…</Text>
          </View>
        ) : (
          plates.map((plate) => {
            const vehicle = vehicles.find((v) => v.plate === plate);
            const { taxes = [], error } = results[plate] || {};
            return (
              <View key={plate} style={styles.card} testID={`taxes-${plate}`}>
                <Text style={styles.cardTitle}>{vehicle?.model}</Text>
                <Text style={styles.cardPlate}>{plate}</Text>
                {error ? (
                  <View style={styles.cardError}>
                    <Text style={styles.errorText}>
                      {error.message || 'Não foi possível consultar os tributos.'}
                    </Text>
                    <Pressable
                      accessibilityRole="button"
                      testID={`taxes-retry-${plate}`}
                      onPress={() => load()}
                    >
                      <Text style={styles.link}>Tentar novamente</Text>
                    </Pressable>
                  </View>
                ) : null}
                {!error && taxes.length === 0 ? (
                  <Text style={styles.stateText}>Nenhum débito encontrado.</Text>
                ) : null}
                {taxes.map((tax) => (
                  <View key={tax.id} style={styles.taxRow}>
                    <View style={styles.taxInfo}>
                      <Text style={styles.taxDescription}>{tax.description || tax.type}</Text>
                      {tax.dueDate ? (
                        <Text style={styles.taxDue}>Vencimento {formatDate(tax.dueDate)}</Text>
                      ) : null}
                    </View>
                    <View style={styles.taxRight}>
                      <Text style={styles.taxAmount}>{currency.format(Number(tax.amount) || 0)}</Text>
                      <Text
                        style={[styles.badge, isPaid(tax) ? styles.badgePaid : styles.badgePending]}
                      >
                        {isPaid(tax) ? 'Pago' : 'Pendente'}
                      </Text>
                    </View>
                  </View>
                ))}
              </View>
            );
          })
        )}
      </ScrollView>

      {!loading ? (
        <View style={[styles.footer, { paddingBottom: insets.bottom + 16 }]}>
          <Text style={styles.total} testID="taxes-total">
            Total pendente: {currency.format(totalPending)}
          </Text>
          <Pressable
            accessibilityRole="button"
            testID="taxes-pay"
            disabled={totalPending === 0}
            onPress={() => setToast('Pagamento de tributos estará disponível em breve.')}
            style={({ pressed }) => [
              styles.primary,
              totalPending === 0 && styles.primaryDisabled,
              pressed && styles.pressed,
            ]}
          >
            <Text style={styles.primaryText}>Pagar pendentes</Text>
          </Pressable>
        </View>
      ) : null}

      <Toast message={toast} onHide={hideToast} bottom={insets.bottom + 140} />
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.white,
  },
  topBar: {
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
    marginBottom: 20,
  },
  state: {
    alignItems: 'center',
    paddingVertical: 48,
    gap: 14,
  },
  stateText: {
    fontSize: 15,
    color: colors.textMuted,
    paddingVertical: 8,
  },
  card: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 14,
    padding: 16,
    marginBottom: 16,
  },
  cardTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.text,
  },
  cardPlate: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.textMuted,
    marginTop: 2,
    marginBottom: 8,
  },
  cardError: {
    paddingVertical: 8,
    gap: 6,
  },
  errorText: {
    color: colors.fiatRed,
    fontSize: 14,
  },
  link: {
    color: colors.orangeDark,
    fontSize: 15,
    fontWeight: '600',
  },
  taxRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  taxInfo: {
    flex: 1,
    paddingRight: 8,
  },
  taxDescription: {
    fontSize: 15,
    color: colors.text,
    fontWeight: '600',
  },
  taxDue: {
    fontSize: 13,
    color: colors.textMuted,
    marginTop: 2,
  },
  taxRight: {
    alignItems: 'flex-end',
    gap: 4,
  },
  taxAmount: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.text,
  },
  badge: {
    fontSize: 12,
    fontWeight: '700',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 8,
    overflow: 'hidden',
  },
  badgePaid: {
    backgroundColor: '#E3F5E8',
    color: '#1B7F3B',
  },
  badgePending: {
    backgroundColor: '#FFF4D6',
    color: '#8A5A00',
  },
  footer: {
    paddingHorizontal: 22,
    paddingTop: 12,
    gap: 10,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  total: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.text,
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
  pressed: {
    opacity: 0.8,
  },
});
