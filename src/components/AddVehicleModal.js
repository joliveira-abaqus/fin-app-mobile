import { useState } from 'react';
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { colors } from '../theme/colors';

// Placa antiga (ABC1234) ou Mercosul (ABC1D23); Renavam com 11 dígitos.
const PLATE_REGEX = /^[A-Z]{3}[0-9][A-Z0-9][0-9]{2}$/;
const RENAVAM_REGEX = /^[0-9]{11}$/;

export default function AddVehicleModal({ visible, onClose, onSubmit }) {
  const [plate, setPlate] = useState('');
  const [renavam, setRenavam] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const reset = () => {
    setPlate('');
    setRenavam('');
    setError('');
    setSubmitting(false);
  };

  const close = () => {
    if (submitting) return;
    reset();
    onClose();
  };

  const submit = async () => {
    if (!PLATE_REGEX.test(plate)) {
      setError('Placa inválida. Use o formato ABC1234 ou ABC1D23.');
      return;
    }
    if (!RENAVAM_REGEX.test(renavam)) {
      setError('Renavam inválido. Informe os 11 dígitos.');
      return;
    }
    setError('');
    setSubmitting(true);
    try {
      await onSubmit(plate, renavam);
      reset();
      onClose();
    } catch (err) {
      setError(err?.message || 'Não foi possível adicionar o veículo.');
      setSubmitting(false);
    }
  };

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={close}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.backdrop}
      >
        <Pressable style={StyleSheet.absoluteFill} onPress={close} accessibilityLabel="Fechar" />
        <View style={styles.sheet}>
          <Text style={styles.title}>Adicionar novo veículo</Text>

          <Text style={styles.label}>Placa</Text>
          <TextInput
            testID="add-vehicle-plate"
            value={plate}
            onChangeText={(text) => setPlate(text.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 7))}
            placeholder="ABC1D23"
            autoCapitalize="characters"
            autoCorrect={false}
            editable={!submitting}
            style={styles.input}
          />

          <Text style={styles.label}>Renavam</Text>
          <TextInput
            testID="add-vehicle-renavam"
            value={renavam}
            onChangeText={(text) => setRenavam(text.replace(/\D/g, '').slice(0, 11))}
            placeholder="11 dígitos"
            keyboardType="number-pad"
            editable={!submitting}
            style={styles.input}
          />

          {error ? (
            <Text style={styles.error} accessibilityLiveRegion="polite">
              {error}
            </Text>
          ) : null}

          <Pressable
            accessibilityRole="button"
            testID="add-vehicle-submit"
            disabled={submitting}
            onPress={submit}
            style={({ pressed }) => [styles.primary, pressed && styles.pressed]}
          >
            {submitting ? (
              <ActivityIndicator color={colors.white} />
            ) : (
              <Text style={styles.primaryText}>Adicionar</Text>
            )}
          </Pressable>
          <Pressable
            accessibilityRole="button"
            testID="add-vehicle-cancel"
            disabled={submitting}
            onPress={close}
            style={({ pressed }) => [styles.secondary, pressed && styles.pressed]}
          >
            <Text style={styles.secondaryText}>Cancelar</Text>
          </Pressable>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
  },
  sheet: {
    backgroundColor: colors.white,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 22,
    paddingBottom: 36,
    gap: 8,
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 8,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.textMuted,
    marginTop: 4,
  },
  input: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 16,
    color: colors.text,
  },
  error: {
    color: colors.fiatRed,
    fontSize: 14,
    marginTop: 4,
  },
  primary: {
    backgroundColor: colors.blue,
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 12,
  },
  primaryText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: '600',
  },
  secondary: {
    borderRadius: 12,
    paddingVertical: 14,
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
