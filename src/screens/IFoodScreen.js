import { useCallback, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Feather, MaterialCommunityIcons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import IFoodLogo from '../components/IFoodLogo';
import Toast from '../components/Toast';
import { restaurants } from '../mocks/ifood';
import { colors } from '../theme/colors';

function RestaurantItem({ restaurant, onPress }) {
  const freeDelivery = restaurant.deliveryFee === 'Grátis';

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${restaurant.name}, ${restaurant.category}, avaliação ${restaurant.rating}`}
      testID={`ifood-restaurant-${restaurant.id}`}
      onPress={() => onPress(restaurant)}
      style={({ pressed }) => [styles.row, pressed && styles.pressed]}
    >
      <View style={styles.badge}>
        <MaterialCommunityIcons name={restaurant.icon} size={24} color={colors.fiatRed} />
      </View>

      <View style={styles.info}>
        <Text style={styles.name}>{restaurant.name}</Text>
        <Text style={styles.meta}>
          {restaurant.category} • {restaurant.deliveryTime}
        </Text>
        <View style={styles.detailsRow}>
          <MaterialCommunityIcons name="star" size={15} color={colors.warning} />
          <Text style={styles.rating}>{restaurant.rating}</Text>
          <Text style={styles.dot}>•</Text>
          <Text style={[styles.fee, freeDelivery && styles.freeFee]}>
            {freeDelivery ? 'Entrega grátis' : `Taxa ${restaurant.deliveryFee}`}
          </Text>
        </View>
      </View>

      <Feather name="chevron-right" size={22} color={colors.textMuted} />
    </Pressable>
  );
}

export default function IFoodScreen({ navigation }) {
  const insets = useSafeAreaInsets();
  const [toast, setToast] = useState('');
  const hideToast = useCallback(() => setToast(''), []);

  const handleRestaurantPress = (restaurant) => {
    setToast(`Protótipo: abrir cardápio de ${restaurant.name} não está disponível.`);
  };

  return (
    <View style={[styles.root, { paddingTop: insets.top }]}>
      <StatusBar style="dark" />
      <View style={styles.topBar}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Voltar"
          testID="ifood-back"
          hitSlop={12}
          onPress={() => navigation.goBack()}
        >
          <Feather name="chevron-left" size={30} color={colors.text} />
        </Pressable>
        <IFoodLogo />
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Ajuda"
          testID="ifood-help"
          hitSlop={12}
          onPress={() => setToast('Protótipo: central de ajuda iFood não está disponível.')}
        >
          <Feather name="help-circle" size={26} color={colors.text} />
        </Pressable>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Restaurantes em destaque para você</Text>
        <Text style={styles.subtitle}>
          Peça pelo iFood usando seus benefícios Itaú e acompanhe as melhores opções perto de você.
        </Text>

        <View style={styles.list}>
          {restaurants.map((restaurant) => (
            <RestaurantItem
              key={restaurant.id}
              restaurant={restaurant}
              onPress={handleRestaurantPress}
            />
          ))}
        </View>
      </ScrollView>

      <View style={[styles.footer, { paddingBottom: insets.bottom + 16 }]}>
        <Pressable
          accessibilityRole="button"
          testID="ifood-coupons"
          onPress={() => setToast('Protótipo: cupons Itaú no iFood não estão disponíveis.')}
          style={({ pressed }) => [styles.primary, pressed && styles.pressed]}
        >
          <Text style={styles.primaryText}>Ver cupons Itaú</Text>
        </Pressable>
        <Pressable
          accessibilityRole="button"
          testID="ifood-orders"
          onPress={() => setToast('Protótipo: histórico de pedidos não está disponível.')}
          style={({ pressed }) => [styles.secondary, pressed && styles.pressed]}
        >
          <Text style={styles.secondaryText}>Meus pedidos</Text>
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
    marginTop: 24,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  badge: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: colors.background,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  info: {
    flex: 1,
  },
  name: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.text,
  },
  meta: {
    fontSize: 14,
    color: colors.textMuted,
    marginTop: 3,
  },
  detailsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 5,
    gap: 5,
  },
  rating: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.text,
  },
  dot: {
    fontSize: 14,
    color: colors.textMuted,
  },
  fee: {
    fontSize: 14,
    color: colors.textMuted,
  },
  freeFee: {
    color: colors.blueLight,
    fontWeight: '600',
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
