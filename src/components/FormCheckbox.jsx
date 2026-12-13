import { View, Text, Pressable, Platform, StyleSheet, useWindowDimensions } from 'react-native';
import Feather from '@expo/vector-icons/Feather';
import { colors, fonts } from '../lib/theme';

export default function FormCheckbox({ label, checked, onChange, compacto = false }) {
  const { width } = useWindowDimensions();
  /** @param {{ key?: string, repeat?: boolean, preventDefault: () => void }} event */
  function onKeyDown(event) {
    if (event.key === ' ') {
      event.preventDefault();
      if (!event.repeat) onChange(!checked);
    }
  }

  return (
    <Pressable
      accessibilityRole="checkbox"
      accessibilityLabel={label}
      aria-checked={checked}
      onPress={() => onChange(!checked)}
      {...(Platform.OS === 'web' ? { onKeyDown } : {})}
      style={[styles.row, (width < 768 || compacto) && styles.mobile]}
    >
      <View style={[styles.box, checked && styles.checked]}>
        {checked && <Feather name="check" size={12} color={colors.text} />}
      </View>
      <Text style={[styles.label, compacto && styles.compactLabel]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: { minHeight: 28, flexDirection: 'row', alignItems: 'center', gap: 8 },
  mobile: { minHeight: 44 },
  box: {
    width: 15,
    height: 15,
    borderRadius: 3,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.background,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checked: { backgroundColor: colors.primary, borderColor: colors.primary },
  label: { flex: 1, fontFamily: fonts.regular, color: colors.muted, fontSize: 11, lineHeight: 16 },
  compactLabel: { flex: 0, flexBasis: 'auto', fontSize: 10 },
});
