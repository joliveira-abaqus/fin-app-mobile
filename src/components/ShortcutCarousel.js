import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { colors } from '../theme/colors';

function Shortcut({ item, onPress }) {
  const clickable = Boolean(item.route);
  const content = (
    <>
      {item.badge ? (
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{item.badge}</Text>
        </View>
      ) : null}
      <View style={styles.tile}>
        <MaterialCommunityIcons name={item.icon} size={28} color={colors.text} />
      </View>
      <Text style={styles.label}>{item.label}</Text>
    </>
  );

  if (!clickable) {
    return <View style={styles.item}>{content}</View>;
  }

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={item.label}
      testID={`shortcut-${item.id}`}
      onPress={() => onPress(item)}
      style={({ pressed }) => [styles.item, pressed && styles.pressed]}
    >
      {content}
    </Pressable>
  );
}

export default function ShortcutCarousel({ items, onPress }) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.list}
    >
      {items.map((item) => (
        <Shortcut key={item.id} item={item} onPress={onPress} />
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  list: {
    paddingHorizontal: 18,
    paddingTop: 12,
    gap: 14,
  },
  item: {
    width: 78,
    alignItems: 'center',
  },
  pressed: {
    opacity: 0.6,
  },
  tile: {
    width: 76,
    height: 76,
    borderRadius: 16,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    marginTop: 10,
    fontSize: 14,
    color: colors.textMuted,
    textAlign: 'center',
  },
  badge: {
    position: 'absolute',
    top: -12,
    zIndex: 1,
    backgroundColor: '#2F5FB3',
    borderRadius: 4,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  badgeText: {
    color: colors.white,
    fontSize: 13,
  },
});
