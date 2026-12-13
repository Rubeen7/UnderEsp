import { useState } from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import HeroDescription from './HeroDescription';
import GenreChip from './GenreChip';
import SearchBar from './SearchBar';
import SectionHeader from './SectionHeader';
import ArtistCard from './ArtistCard';
import { obtenerArtistas } from '../services/artistas';
import useDatosRemotos from '../hooks/useDatosRemotos';
import EstadoCarga from './EstadoCarga';
import { colors, fonts } from '../lib/theme';
import { generos, normalizarNombre } from '../lib/catalogo';

export default function ExploreSection({ esMovil = false }) {
  const {
    datos: artistasExplorar,
    cargando,
    error,
    reintentar,
  } = useDatosRemotos(obtenerArtistas, []);
  const [busqueda, setBusqueda] = useState('');
  const [genero, setGenero] = useState('Todos');
  const [ancho, setAncho] = useState(0);
  const columnas = Math.max(1, Math.min(4, Math.floor((ancho + 16) / 176)));
  const anchoTarjeta = ancho > 0 ? (ancho - (columnas - 1) * 16) / columnas : '100%';
  const consulta = normalizarNombre(busqueda);
  const resultados = artistasExplorar.filter(
    (artista) =>
      (genero === 'Todos' || artista.genero === genero) &&
      normalizarNombre(artista.nombre).includes(consulta)
  );

  function limpiarFiltros() {
    setBusqueda('');
    setGenero('Todos');
  }

  return (
    <View style={[styles.content, esMovil && styles.mobile]}>
      <View style={styles.hero}>
        <View style={styles.heading}>
          <Text accessibilityRole="header" style={styles.title}>
            Explorar artistas
          </Text>
          <HeroDescription texto="Descubre artistas under de España y filtra por género." />
        </View>
        <View style={[styles.controls, ancho < 640 && styles.stacked]}>
          <View style={styles.genres}>
            {['Todos', ...generos].map((nombre) => (
              <GenreChip
                key={nombre}
                texto={nombre}
                seleccionado={genero === nombre}
                onPress={() => setGenero(nombre)}
              />
            ))}
          </View>
          <View style={[styles.search, ancho < 640 && styles.fullWidth]}>
            <SearchBar
              compacto
              value={busqueda}
              onChangeText={setBusqueda}
              placeholder="Buscar artista..."
            />
          </View>
        </View>
      </View>

      <View onLayout={(event) => setAncho(event.nativeEvent.layout.width)}>
        <SectionHeader texto="Artistas destacados" />
        {cargando || error ? (
          <EstadoCarga cargando={cargando} onReintentar={reintentar} recurso="los artistas" />
        ) : resultados.length ? (
          <View style={styles.grid}>
            {resultados.map((artista) => (
              <View key={artista.id} style={{ width: anchoTarjeta }}>
                <ArtistCard {...artista} explorar esMovil={esMovil} />
              </View>
            ))}
          </View>
        ) : (
          <View style={styles.empty}>
            <Text style={styles.emptyTitle}>No encontramos artistas</Text>
            <Text style={styles.emptyText}>Prueba con otro nombre o cambia el género.</Text>
            <Pressable accessibilityRole="button" onPress={limpiarFiltros} style={styles.reset}>
              <Text style={styles.resetText}>Limpiar filtros</Text>
            </Pressable>
          </View>
        )}
        {!cargando && !error && (
          <Text accessibilityLiveRegion="polite" style={styles.count}>
            {resultados.length} {resultados.length === 1 ? 'artista' : 'artistas'}
          </Text>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  content: { padding: 40, gap: 36, width: '100%', maxWidth: 1200, alignSelf: 'center' },
  mobile: { padding: 16, paddingTop: 8, paddingBottom: 28, gap: 28 },
  hero: { gap: 20 },
  heading: { gap: 4 },
  title: { color: colors.text, fontFamily: fonts.bold, fontSize: 28, lineHeight: 36 },
  controls: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 20,
  },
  stacked: { flexDirection: 'column', alignItems: 'stretch', gap: 16 },
  genres: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  search: { width: 280 },
  fullWidth: { width: '100%' },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 16 },
  count: { color: colors.muted, fontFamily: fonts.regular, fontSize: 11, marginTop: 12 },
  empty: {
    padding: 28,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    alignItems: 'center',
    gap: 10,
  },
  emptyTitle: { color: colors.text, fontFamily: fonts.bold, fontSize: 16, textAlign: 'center' },
  emptyText: { color: colors.muted, fontFamily: fonts.regular, fontSize: 13, textAlign: 'center' },
  reset: { minHeight: 44, justifyContent: 'center', paddingHorizontal: 16 },
  resetText: { color: colors.primary, fontFamily: fonts.bold, fontSize: 13 },
});
