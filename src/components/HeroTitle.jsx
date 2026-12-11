import { View, Text, StyleSheet } from 'react-native';
import { colors, fonts } from '../lib/theme';

/* texto y destacado forman el título; esMovil adapta su tamaño. */
export default function HeroTitle({ texto = 'Descubre artistas', destacado = 'antes de que peguen', esMovil = false }) {
  return (
    <View style={!esMovil && styles.accent}>
      <Text accessibilityRole="header" style={[styles.title, esMovil && styles.mobile]}>
        {texto}{'\n'}
        <Text style={{ color: colors.primary }}>{destacado}</Text>
      </Text>
    </View>
  );
}
const styles = StyleSheet.create({
  accent: { borderLeftWidth: 4, borderLeftColor: colors.primary, paddingLeft: 16 },
  title: { color: colors.text, fontFamily: fonts.bold, fontSize: 36, lineHeight: 44 },
  mobile: { fontSize: 25, lineHeight: 32 },
});
