import { View, Text, Pressable, ActivityIndicator, StyleSheet } from 'react-native';
import { colors, fonts } from '../lib/theme';

export default function EstadoCarga({ cargando, onReintentar, recurso = 'los datos' }) {
  return (
    <View style={styles.container}>
      {cargando && <ActivityIndicator color={colors.primary} />}
      <Text accessibilityLiveRegion="polite" style={styles.text}>
        {cargando
          ? `Cargando ${recurso}…`
          : `No se han podido cargar ${recurso}. Comprueba tu conexión e inténtalo de nuevo.`}
      </Text>
      {!cargando && (
        <Pressable accessibilityRole="button" onPress={onReintentar} style={styles.button}>
          <Text style={styles.retry}>Reintentar</Text>
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    gap: 12,
    alignItems: 'center',
    borderRadius: 10,
    backgroundColor: colors.surface,
  },
  text: {
    fontFamily: fonts.regular,
    color: colors.muted,
    fontSize: 13,
    lineHeight: 20,
    textAlign: 'center',
  },
  button: { minHeight: 44, paddingHorizontal: 16, justifyContent: 'center' },
  retry: { fontFamily: fonts.bold, color: colors.primary, fontSize: 13 },
});
