import { View, Text, ScrollView, Pressable, StyleSheet } from 'react-native';
import SectionHeader from './SectionHeader';
import ArtistCard from './ArtistCard';
import { colors, fonts } from '../lib/theme';

export default function DiscoverSection({
  artistas = [],
  esMovil = false,
  titulo = 'Descubrimientos',
  onVerTodos,
  onLimpiar,
}) {
  const tarjetas = artistas.map((artista) => (
    <ArtistCard key={artista.id} {...artista} esMovil={esMovil} />
  ));
  return (
    <View>
      <SectionHeader texto={titulo} onVerTodos={onVerTodos} />
      {artistas.length === 0 ? (
        <View style={styles.empty}>
          <Text style={styles.emptyText}>No hay artistas con ese nombre y género.</Text>
          {onLimpiar && (
            <Pressable
              accessibilityRole="button"
              onPress={onLimpiar}
              style={{ paddingVertical: 12 }}
            >
              <Text style={styles.reset}>Limpiar filtros</Text>
            </Pressable>
          )}
        </View>
      ) : esMovil ? (
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.cards}
        >
          {tarjetas}
        </ScrollView>
      ) : (
        <View style={[styles.cards, { flexWrap: 'wrap' }]}>{tarjetas}</View>
      )}
    </View>
  );
}
const styles = StyleSheet.create({
  cards: { flexDirection: 'row', gap: 16 },
  empty: { padding: 24, borderRadius: 10, backgroundColor: colors.card },
  emptyText: { color: colors.muted, fontFamily: fonts.regular, fontSize: 14 },
  reset: { color: colors.primary, fontFamily: fonts.bold, fontSize: 13 },
});
