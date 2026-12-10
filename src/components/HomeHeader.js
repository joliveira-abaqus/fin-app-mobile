import { StyleSheet, Text, View } from 'react-native';
import { Feather, MaterialCommunityIcons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Avatar from './Avatar';
import { colors } from '../theme/colors';

export default function HomeHeader({ initials, level }) {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.container, { paddingTop: insets.top + 16 }]}>
      <View style={styles.left}>
        <Avatar initials={initials} size={40} />
        <View style={styles.badge}>
          <MaterialCommunityIcons name="hexagon" size={18} color={colors.white} />
          <Text style={styles.badgeNumber}>{level}</Text>
          <Text style={styles.badgeText}>Nível {level}</Text>
        </View>
      </View>
      <View style={styles.icons}>
        <Feather name="search" size={24} color={colors.white} />
        <View>
          <MaterialCommunityIcons name="bell" size={24} color={colors.white} />
          <View style={styles.dot} />
        </View>
        <Feather name="message-square" size={24} color={colors.white} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.blue,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingBottom: 14,
  },
  left: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.15)',
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 7,
  },
  badgeNumber: {
    position: 'absolute',
    left: 18,
    width: 18,
    textAlign: 'center',
    color: colors.blue,
    fontSize: 10,
    fontWeight: '800',
  },
  badgeText: {
    color: colors.white,
    fontWeight: '700',
    fontSize: 15,
    marginLeft: 6,
  },
  icons: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 26,
  },
  dot: {
    position: 'absolute',
    top: -2,
    right: -3,
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#F00',
    borderWidth: 1,
    borderColor: colors.white,
  },
});
