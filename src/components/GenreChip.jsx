import { Pressable, Text, StyleSheet } from 'react-native';
import { colors, fonts } from '../lib/theme';

/** texto nombra el género, seleccionado lo resalta y onPress cambia el filtro. */
export default function GenreChip({ texto = 'Todos', seleccionado = false, onPress }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected: seleccionado }}
      onPress={onPress}
      style={({ pressed }) => [styles.chip, seleccionado && styles.selected, pressed && { opacity: 0.7 }]}
    >
      <Text style={[styles.text, seleccionado && { color: '#FFFFFF' }]}>{texto}</Text>
    </Pressable>
  );
}
const styles = StyleSheet.create({
  chip: { minHeight: 32, paddingHorizontal: 13, justifyContent: 'center', borderRadius: 20, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.card },
  selected: { backgroundColor: colors.primary, borderColor: colors.primary },
  text: { fontFamily: fonts.regular, fontSize: 11, color: colors.muted },
});
