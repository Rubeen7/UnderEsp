import { View, StyleSheet } from 'react-native';
import HeroTitle from './HeroTitle';
import HeroDescription from './HeroDescription';
import SearchBar from './SearchBar';
import GenreChip from './GenreChip';
import { colors } from '../lib/theme';
import { generos } from '../lib/catalogo';

export default function HeroSection({
  esMovil = false,
  busqueda = '',
  onBusquedaChange,
  onBuscar,
  genero = 'Todos',
  onGeneroChange,
}) {
  return (
    <View style={[styles.hero, esMovil && styles.mobile]}>
      {!esMovil && (
        <View pointerEvents="none" style={StyleSheet.absoluteFill}>
          <View style={styles.circleLarge} />
          <View style={styles.circleSmall} />
        </View>
      )}
      <HeroTitle esMovil={esMovil} />
      <HeroDescription />
      <SearchBar value={busqueda} onChangeText={onBusquedaChange} onBuscar={onBuscar} />
      <View style={styles.genres}>
        {['Todos', ...generos].map((nombre) => (
          <GenreChip
            key={nombre}
            texto={nombre}
            seleccionado={genero === nombre}
            onPress={() => onGeneroChange?.(nombre)}
          />
        ))}
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  hero: {
    backgroundColor: colors.surface,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#222222',
    padding: 28,
    gap: 16,
    overflow: 'hidden',
  },
  mobile: {
    backgroundColor: colors.background,
    borderWidth: 0,
    borderRadius: 0,
    padding: 0,
    gap: 14,
  },
  genres: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  circleLarge: {
    position: 'absolute',
    width: 250,
    height: 250,
    borderRadius: 125,
    backgroundColor: '#32191D',
    top: -110,
    right: -40,
  },
  circleSmall: {
    position: 'absolute',
    width: 150,
    height: 150,
    borderRadius: 75,
    backgroundColor: '#27171A',
    top: 72,
    right: -45,
  },
});
