import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Image } from 'expo-image';
import { Link } from 'expo-router';
import { colors, fonts } from '../lib/theme';

export default function ArtistCard({
  id = '',
  nombre = 'Artista',
  ciudad = '',
  genero = '',
  imagen = null,
  posicionImagen = undefined,
  esMovil = false,
  explorar = false,
}) {
  const iniciales = nombre
    .split(' ')
    .map((parte) => parte[0])
    .slice(0, 2)
    .join('');
  return (
    <View
      style={[styles.card, explorar ? styles.explore : esMovil ? styles.mobile : styles.desktop]}
    >
      {imagen ? (
        <Image
          source={imagen}
          contentFit="cover"
          contentPosition={posicionImagen}
          accessibilityLabel={'Foto de ' + nombre}
          style={[styles.image, explorar && styles.exploreImage]}
        />
      ) : (
        <View
          accessibilityLabel={'Foto pendiente de ' + nombre}
          style={[styles.image, styles.placeholder, explorar && styles.exploreImage]}
        >
          <Text style={styles.initials}>{iniciales}</Text>
          <Text style={styles.placeholderLabel}>Foto próximamente</Text>
        </View>
      )}
      <View style={[styles.info, explorar && styles.exploreInfo]}>
        <View style={styles.accent} />
        <Text numberOfLines={1} style={styles.name}>
          {nombre}
        </Text>
        {explorar ? (
          <>
            <View style={styles.metadata}>
              <Text numberOfLines={1} style={[styles.details, styles.city]}>
                {ciudad}
              </Text>
              <View style={styles.badge}>
                <Text style={styles.genre}>{genero}</Text>
              </View>
            </View>
            <Link href={{ pathname: '/artista/[id]', params: { id } }} asChild>
              <Pressable
                accessibilityRole="link"
                accessibilityLabel={'Ver perfil de ' + nombre}
                style={StyleSheet.flatten([styles.profileButton, esMovil && styles.mobileButton])}
              >
                <Text style={styles.profileLabel}>Ver perfil</Text>
              </Pressable>
            </Link>
          </>
        ) : (
          <Text numberOfLines={1} style={styles.details}>
            {ciudad} · {genero}
          </Text>
        )}
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 10,
    overflow: 'hidden',
    backgroundColor: colors.card,
  },
  desktop: { flex: 1, minWidth: 160, maxWidth: 340 },
  mobile: { width: 160 },
  explore: { width: '100%' },
  image: { width: '100%', aspectRatio: 1.4, backgroundColor: '#252525' },
  exploreImage: { aspectRatio: 1.85 },
  placeholder: {
    justifyContent: 'center',
    alignItems: 'center',
    gap: 6,
    backgroundColor: '#291A20',
  },
  initials: { color: '#B77B85', fontFamily: fonts.bold, fontSize: 32 },
  placeholderLabel: { color: colors.muted, fontFamily: fonts.regular, fontSize: 10 },
  info: { padding: 12, gap: 6 },
  exploreInfo: { padding: 10, gap: 6 },
  accent: { width: 32, height: 3, backgroundColor: colors.primary, borderRadius: 2 },
  name: { fontFamily: fonts.bold, fontSize: 14, color: colors.text },
  details: { fontFamily: fonts.regular, fontSize: 11, color: colors.muted },
  metadata: { flexDirection: 'row', alignItems: 'center', gap: 4, minHeight: 20 },
  city: { flex: 1 },
  badge: {
    borderWidth: 1,
    borderColor: '#65212C',
    borderRadius: 12,
    paddingHorizontal: 7,
    paddingVertical: 2,
    backgroundColor: '#35191F',
  },
  genre: { color: colors.primary, fontFamily: fonts.regular, fontSize: 9 },
  profileButton: {
    minHeight: 28,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 6,
    backgroundColor: colors.surface,
    marginTop: 2,
  },
  mobileButton: { minHeight: 44 },
  profileLabel: { color: colors.text, fontFamily: fonts.bold, fontSize: 10 },
});
