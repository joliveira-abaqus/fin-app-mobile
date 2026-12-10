import { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Feather, MaterialCommunityIcons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Avatar from '../components/Avatar';
import ItauLogo from '../components/ItauLogo';
import { user } from '../mocks/user';
import { colors } from '../theme/colors';

const quickActions = [
  { id: 'pix', label: 'Pix e\ntransferir', icon: 'diamond-outline' },
  { id: 'pagar', label: 'Pagar', icon: 'barcode' },
  { id: 'cartao', label: 'Cartão\nvirtual', icon: 'credit-card-outline' },
  { id: 'extrato', label: 'Extrato', icon: 'format-list-bulleted' },
];

export default function LoginScreen({ navigation }) {
  const insets = useSafeAreaInsets();
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = () => {
    if (password === user.prototypePassword) {
      setError('');
      setPassword('');
      navigation.replace('Home');
    } else {
      setError('Senha incorreta. Tente novamente.');
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.root}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
        <LinearGradient
          colors={[colors.blueItau, colors.blue, colors.navy]}
          locations={[0, 0.6, 1]}
          style={[styles.panel, { paddingTop: insets.top + 20 }]}
        >
          <View style={styles.topRow}>
            <View style={styles.itoken}>
              <MaterialCommunityIcons name="link-variant" size={26} color={colors.white} />
              <Text style={styles.itokenText}>iToken</Text>
            </View>
            <Feather name="help-circle" size={28} color={colors.white} />
          </View>

          <View style={styles.userPill}>
            <Avatar initials={user.initials} size={58} />
            <View>
              <Text style={styles.userName}>{user.name}</Text>
              <Text style={styles.userAccount}>
                {user.agency} {user.account}
              </Text>
              <Text style={styles.switchAccount}>Trocar conta</Text>
            </View>
          </View>

          <View style={styles.middle}>
            <ItauLogo size={64} />
            <Text style={styles.slogan}>Itaú,{'\n'}feito com você</Text>

            <Text style={styles.inputLabel}>Senha eletrônica</Text>
            <TextInput
              value={password}
              onChangeText={(text) => {
                setPassword(text);
                if (error) setError('');
              }}
              secureTextEntry
              keyboardType="number-pad"
              maxLength={6}
              placeholder="Digite sua senha"
              placeholderTextColor="rgba(255,255,255,0.6)"
              style={styles.input}
              onSubmitEditing={handleLogin}
              returnKeyType="go"
              testID="password-input"
            />
            {error ? <Text style={styles.error}>{error}</Text> : null}
            <Text style={styles.hint}>Protótipo: use a senha {user.prototypePassword}</Text>
          </View>

          <View style={styles.actions}>
            {quickActions.map((action) => (
              <View key={action.id} style={styles.action}>
                <View style={styles.actionTile}>
                  <MaterialCommunityIcons name={action.icon} size={28} color={colors.white} />
                </View>
                <Text style={styles.actionLabel}>{action.label}</Text>
              </View>
            ))}
          </View>
        </LinearGradient>

        <Pressable
          onPress={handleLogin}
          accessibilityRole="button"
          testID="login-button"
          style={({ pressed }) => [
            styles.accessRow,
            { paddingBottom: insets.bottom + 24 },
            pressed && styles.pressed,
          ]}
        >
          <Feather name="home" size={28} color={colors.white} />
          <Text style={styles.accessText}>Acessar</Text>
          <Feather name="chevron-right" size={28} color={colors.white} />
        </Pressable>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.blue,
  },
  scroll: {
    flexGrow: 1,
  },
  panel: {
    flexGrow: 1,
    paddingHorizontal: 22,
    paddingBottom: 28,
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  itoken: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  itokenText: {
    color: colors.white,
    fontSize: 18,
    fontWeight: '600',
  },
  userPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    alignSelf: 'flex-start',
    marginTop: 40,
    paddingVertical: 14,
    paddingLeft: 14,
    paddingRight: 36,
    borderRadius: 50,
    backgroundColor: 'rgba(255,255,255,0.12)',
  },
  userName: {
    color: colors.white,
    fontSize: 20,
    fontWeight: '700',
  },
  userAccount: {
    color: colors.white,
    fontSize: 14,
    marginTop: 2,
  },
  switchAccount: {
    color: colors.white,
    fontSize: 14,
    fontWeight: '700',
    marginTop: 2,
  },
  middle: {
    flex: 1,
    justifyContent: 'flex-end',
    marginTop: 48,
    paddingHorizontal: 12,
  },
  slogan: {
    color: colors.white,
    fontSize: 26,
    fontWeight: '700',
    lineHeight: 34,
    marginTop: 20,
  },
  inputLabel: {
    color: colors.white,
    fontSize: 14,
    marginTop: 28,
  },
  input: {
    color: colors.white,
    fontSize: 20,
    borderBottomWidth: 1.5,
    borderBottomColor: 'rgba(255,255,255,0.7)',
    paddingVertical: 8,
    letterSpacing: 4,
  },
  error: {
    color: '#FFB4A6',
    marginTop: 8,
    fontSize: 14,
  },
  hint: {
    color: 'rgba(255,255,255,0.7)',
    marginTop: 8,
    fontSize: 12,
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 32,
  },
  action: {
    alignItems: 'center',
    width: 76,
  },
  actionTile: {
    width: 64,
    height: 64,
    borderRadius: 16,
    backgroundColor: 'rgba(255,255,255,0.12)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionLabel: {
    color: colors.white,
    textAlign: 'center',
    marginTop: 10,
    fontSize: 14,
  },
  accessRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    paddingHorizontal: 34,
    paddingTop: 28,
  },
  accessText: {
    flex: 1,
    color: colors.white,
    fontSize: 18,
    fontWeight: '700',
  },
  pressed: {
    opacity: 0.7,
  },
});
