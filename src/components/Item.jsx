import { Pressable, Text, StyleSheet } from 'react-native';
import Feather from '@expo/vector-icons/Feather';
import { colors, fonts } from '../lib/theme';

/** @param {{ texto?: string, icono?: keyof typeof Feather.glyphMap, esMovil?: boolean, activo?: boolean, onPress?: () => void }} props */
export default function Item({
  texto = 'Inicio',
  icono = 'home',
  esMovil = false,
  activo = false,
  onPress,
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={texto}
      accessibilityState={{ selected: activo }}
      onPress={onPress}
      style={({ pressed }) => [
        styles.item,
        esMovil && styles.mobile,
        activo && !esMovil && styles.active,
        pressed && { opacity: 0.65 },
      ]}
    >
      <Feather
        name={icono}
        size={esMovil ? 21 : 18}
        color={activo ? colors.primary : colors.muted}
      />
      <Text
        style={[styles.text, esMovil && styles.mobileText, activo && { color: colors.primary }]}
      >
        {texto}
      </Text>
    </Pressable>
  );
}
const styles = StyleSheet.create({
  item: {
    minHeight: 44,
    padding: 12,
    borderRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  mobile: {
    flex: 1,
    minHeight: 58,
    flexDirection: 'column',
    justifyContent: 'center',
    gap: 5,
    padding: 6,
  },
  active: { backgroundColor: '#301217' },
  text: { fontFamily: fonts.regular, fontSize: 13, color: colors.muted },
  mobileText: { fontSize: 10 },
});
