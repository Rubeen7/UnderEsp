import { View, Text, StyleSheet } from 'react-native';
import { Image } from 'expo-image';
import { colors, fonts } from '../lib/theme';

/** Recibe los datos del artista. esMovil fija el ancho para la lista horizontal. */
export default function ArtistCard({ nombre = 'Artista', ciudad = '', genero = '', imagen, esMovil = false }) {
  return (
    <View style={[styles.card, esMovil ? styles.mobile : styles.desktop]}>
      <Image source={imagen} contentFit="cover" accessibilityLabel={'Foto de ' + nombre} style={styles.image} />
      <View style={styles.info}>
        <View style={styles.accent} />
        <Text style={styles.name}>{nombre}</Text>
        <Text numberOfLines={1} style={styles.details}>{ciudad} · {genero}</Text>
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  card: { borderWidth: 1, borderColor: colors.border, borderRadius: 10, overflow: 'hidden', backgroundColor: colors.card },
  desktop: { flex: 1, minWidth: 160, maxWidth: 340 },
  mobile: { width: 160 },
  image: { width: '100%', aspectRatio: 1.4, backgroundColor: '#252525' },
  info: { padding: 12, gap: 6 },
  accent: { width: 32, height: 3, backgroundColor: colors.primary, borderRadius: 2 },
  name: { fontFamily: fonts.bold, fontSize: 14, color: colors.text },
  details: { fontFamily: fonts.regular, fontSize: 11, color: colors.muted },
});
