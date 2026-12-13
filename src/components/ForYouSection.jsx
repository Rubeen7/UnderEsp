import { View, Text, StyleSheet } from 'react-native';
import { colors, fonts } from '../lib/theme';

/** Presentación provisional del bloque de recomendaciones de la maqueta móvil. */
export default function ForYouSection() {
  return (
    <View style={{ gap: 12 }}>
      <Text accessibilityRole="header" style={styles.title}>
        Para ti
      </Text>
      <View style={styles.card}>
        <View style={styles.accent} />
        <View style={{ flex: 1, gap: 5 }}>
          <Text style={styles.text}>Recomendaciones según tus gustos</Text>
          <Text style={styles.caption}>Trap · Rap · Reggaetón español</Text>
        </View>
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  title: { fontFamily: fonts.bold, fontSize: 17, color: colors.text },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 14,
    borderRadius: 9,
    backgroundColor: colors.card,
  },
  accent: { width: 3, height: 34, borderRadius: 2, backgroundColor: colors.primary },
  text: { fontFamily: fonts.regular, fontSize: 12, color: colors.text },
  caption: { fontFamily: fonts.regular, fontSize: 11, color: colors.muted },
});
