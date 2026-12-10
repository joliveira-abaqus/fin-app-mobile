import { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { COMMENT_MAX_LENGTH, ratings } from '../mocks/feedback';
import { colors } from '../theme/colors';

export default function FeedbackCard() {
  const [rating, setRating] = useState(null);
  const [comment, setComment] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const canSubmit = rating !== null;

  const reset = () => {
    setRating(null);
    setComment('');
    setSubmitted(false);
  };

  if (submitted) {
    const selected = ratings.find((r) => r.value === rating);
    return (
      <View style={[styles.card, styles.thanks]} testID="feedback-thanks">
        <View style={styles.check}>
          <Feather name="check" size={28} color={colors.white} />
        </View>
        <Text style={styles.thanksTitle}>Obrigado pela sua avaliação!</Text>
        <Text style={styles.thanksText}>
          Sua opinião ({selected?.label.replace('\n', ' ')}) nos ajuda a melhorar a sua tela
          inicial.
        </Text>
        <Pressable onPress={reset} accessibilityRole="button">
          <Text style={styles.link}>Avaliar novamente</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={styles.card}>
      <Text style={styles.title}>Queremos saber a sua opinião (opcional)</Text>
      <Text style={styles.question}>O que você achou da experiência da sua tela inicial?</Text>

      <View style={styles.ratings}>
        {ratings.map((r) => {
          const isSelected = rating === r.value;
          const dimmed = rating !== null && !isSelected;
          return (
            <Pressable
              key={r.value}
              accessibilityRole="radio"
              accessibilityState={{ selected: isSelected }}
              accessibilityLabel={r.label.replace('\n', ' ')}
              testID={`rating-${r.value}`}
              onPress={() => setRating(r.value)}
              style={[styles.rating, dimmed && styles.dimmed]}
            >
              <View style={[styles.emojiWrap, isSelected && styles.emojiSelected]}>
                <Text style={styles.emoji}>{r.emoji}</Text>
              </View>
              <Text style={[styles.ratingLabel, isSelected && styles.ratingLabelSelected]}>
                {r.label}
              </Text>
            </Pressable>
          );
        })}
      </View>

      <TextInput
        value={comment}
        onChangeText={setComment}
        maxLength={COMMENT_MAX_LENGTH}
        placeholder="Quer fazer um comentário? (opcional)"
        placeholderTextColor={colors.textMuted}
        style={styles.input}
        multiline
        testID="feedback-comment"
      />
      <Text style={styles.counter}>
        {comment.length}/{COMMENT_MAX_LENGTH}
      </Text>

      <Pressable
        accessibilityRole="button"
        accessibilityState={{ disabled: !canSubmit }}
        disabled={!canSubmit}
        onPress={() => setSubmitted(true)}
        testID="feedback-submit"
        style={({ pressed }) => [
          styles.button,
          canSubmit ? styles.buttonEnabled : styles.buttonDisabled,
          pressed && canSubmit && styles.pressed,
        ]}
      >
        <Text style={[styles.buttonText, !canSubmit && styles.buttonTextDisabled]}>
          Enviar avaliação
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.white,
    borderRadius: 18,
    padding: 22,
    marginHorizontal: 18,
  },
  title: {
    fontSize: 17,
    fontWeight: '700',
    color: colors.text,
    lineHeight: 24,
  },
  question: {
    fontSize: 18,
    color: colors.text,
    marginTop: 18,
    lineHeight: 26,
  },
  ratings: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 20,
  },
  rating: {
    alignItems: 'center',
    width: 58,
  },
  dimmed: {
    opacity: 0.4,
  },
  emojiWrap: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: 'transparent',
  },
  emojiSelected: {
    borderColor: colors.orange,
  },
  emoji: {
    fontSize: 28,
  },
  ratingLabel: {
    marginTop: 6,
    fontSize: 14,
    color: colors.text,
    textAlign: 'center',
  },
  ratingLabelSelected: {
    fontWeight: '700',
  },
  input: {
    marginTop: 34,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    fontSize: 15,
    color: colors.text,
    paddingVertical: 10,
    minHeight: 44,
  },
  counter: {
    alignSelf: 'flex-end',
    marginTop: 8,
    fontSize: 13,
    color: colors.textMuted,
  },
  button: {
    marginTop: 26,
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
  },
  buttonEnabled: {
    backgroundColor: colors.orange,
  },
  buttonDisabled: {
    backgroundColor: colors.disabled,
  },
  pressed: {
    opacity: 0.8,
  },
  buttonText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: '700',
  },
  buttonTextDisabled: {
    color: colors.disabledText,
  },
  thanks: {
    alignItems: 'center',
    paddingVertical: 32,
  },
  check: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#00A859',
    alignItems: 'center',
    justifyContent: 'center',
  },
  thanksTitle: {
    marginTop: 16,
    fontSize: 18,
    fontWeight: '700',
    color: colors.text,
  },
  thanksText: {
    marginTop: 8,
    fontSize: 15,
    color: colors.textMuted,
    textAlign: 'center',
    lineHeight: 21,
  },
  link: {
    marginTop: 18,
    color: colors.orange,
    fontWeight: '700',
    fontSize: 15,
  },
});
