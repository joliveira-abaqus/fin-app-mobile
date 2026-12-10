import { StyleSheet, Text, View } from 'react-native';
import { Feather, MaterialCommunityIcons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors } from '../theme/colors';

const tabs = [
  { id: 'inicio', label: 'Início', icon: <Feather name="home" size={24} color={colors.white} /> },
  { id: 'extrato', label: 'Extrato', icon: <Feather name="list" size={24} color={colors.text} /> },
  {
    id: 'pagamentos',
    label: 'Pagamentos',
    icon: <MaterialCommunityIcons name="swap-horizontal" size={26} color={colors.text} />,
  },
  { id: 'pravoce', label: 'Pra você', icon: <Feather name="gift" size={24} color={colors.text} /> },
  { id: 'menu', label: 'Menu', icon: <Feather name="grid" size={24} color={colors.text} /> },
];

// Apenas visual: nenhuma aba navega.
export default function BottomTabBar() {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.bar, { paddingBottom: Math.max(insets.bottom, 10) }]}>
      {tabs.map((tab) =>
        tab.id === 'inicio' ? (
          <View key={tab.id} style={styles.tab} accessibilityLabel={tab.label}>
            <View style={styles.active}>{tab.icon}</View>
          </View>
        ) : (
          <View key={tab.id} style={styles.tab}>
            {tab.icon}
            <Text style={styles.label}>{tab.label}</Text>
          </View>
        ),
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    backgroundColor: colors.white,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingTop: 8,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  active: {
    width: 52,
    height: 52,
    borderRadius: 12,
    backgroundColor: colors.orangeDark,
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    fontSize: 13,
    color: colors.text,
  },
});
