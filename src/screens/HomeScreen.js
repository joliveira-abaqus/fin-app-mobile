import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';
import AccountCard from '../components/AccountCard';
import ActionCards from '../components/ActionCards';
import AssistantFab from '../components/AssistantFab';
import BoletoCard from '../components/BoletoCard';
import BottomTabBar from '../components/BottomTabBar';
import FeedbackCard from '../components/FeedbackCard';
import HomeHeader from '../components/HomeHeader';
import ShortcutCarousel from '../components/ShortcutCarousel';
import { account, boleto } from '../mocks/account';
import { shortcuts } from '../mocks/shortcuts';
import { user } from '../mocks/user';
import { colors } from '../theme/colors';

export default function HomeScreen({ navigation }) {
  const [valuesVisible, setValuesVisible] = useState(false);

  return (
    <View style={styles.root}>
      <StatusBar style="light" />
      <HomeHeader initials={user.initials} level={user.level} />

      <ScrollView style={styles.scroll} contentContainerStyle={styles.content}>
        <View style={styles.blueArea}>
          <BoletoCard {...boleto} />
        </View>

        <View style={styles.sheet}>
          <View style={styles.handle} />
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Meu Itaú</Text>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={valuesVisible ? 'Ocultar valores' : 'Mostrar valores'}
              testID="toggle-values"
              hitSlop={12}
              onPress={() => setValuesVisible((v) => !v)}
            >
              <Feather name={valuesVisible ? 'eye' : 'eye-off'} size={24} color={colors.text} />
            </Pressable>
          </View>

          <ShortcutCarousel
            items={shortcuts}
            onPress={(item) => navigation.navigate(item.route)}
          />

          <View style={styles.gap} />
          <AccountCard {...account} visible={valuesVisible} />
          <View style={styles.gap} />
          <ActionCards />
          <View style={styles.gapLarge} />
          <FeedbackCard />
        </View>
      </ScrollView>

      <AssistantFab bottom={110} />
      <BottomTabBar />
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.blue,
  },
  scroll: {
    flex: 1,
  },
  content: {
    flexGrow: 1,
  },
  blueArea: {
    backgroundColor: colors.blue,
    paddingTop: 20,
    paddingBottom: 28,
  },
  sheet: {
    flexGrow: 1,
    backgroundColor: colors.background,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingBottom: 110,
  },
  handle: {
    alignSelf: 'center',
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#B9BBC0',
    marginTop: 10,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 22,
    paddingTop: 24,
    paddingBottom: 18,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.text,
  },
  gap: {
    height: 24,
  },
  gapLarge: {
    height: 36,
  },
});
