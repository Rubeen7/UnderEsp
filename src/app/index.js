import { useState } from 'react';
import { View, ScrollView, StyleSheet, useWindowDimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import Header from '../components/Header';
import Navbar from '../components/Navbar';
import HeroSection from '../components/HeroSection';
import DiscoverSection from '../components/DiscoverSection';
import ForYouSection from '../components/ForYouSection';
import { artistas } from '../services/artistas';
import { colors } from '../lib/theme';

export default function Index() {
  const { width } = useWindowDimensions();
  const esMovil = width < 768;
  const [busqueda, setBusqueda] = useState('');
  const [consulta, setConsulta] = useState('');
  const [genero, setGenero] = useState('Todos');

  // De momento buscamos por nombre en los datos de ejemplo.
  const artistasFiltrados = artistas.filter((artista) =>
    (genero === 'Todos' || artista.genero === genero) &&
    artista.nombre.toLowerCase().includes(consulta.toLowerCase())
  );

  function limpiarFiltros() {
    setBusqueda('');
    setConsulta('');
    setGenero('Todos');
  }

  return (
    <SafeAreaView style={styles.screen}>
      <Header />
      <View style={{ flex: 1, flexDirection: esMovil ? 'column-reverse' : 'row', overflow: 'hidden' }}>
        <Navbar esMovil={esMovil} />
        <ScrollView style={{ flex: 1 }} keyboardShouldPersistTaps="handled">
          <View style={[styles.content, esMovil && styles.mobile]}>
            <HeroSection
              esMovil={esMovil}
              busqueda={busqueda}
              onBusquedaChange={setBusqueda}
              onBuscar={() => setConsulta(busqueda.trim())}
              genero={genero}
              onGeneroChange={setGenero}
            />
            <DiscoverSection
              artistas={artistasFiltrados}
              esMovil={esMovil}
              titulo={consulta ? 'Resultados para «' + consulta + '»' : esMovil ? 'Descubrimientos' : 'Descubrimientos de esta semana'}
              onVerTodos={() => router.push('/explorar')}
              onLimpiar={limpiarFiltros}
            />
            {esMovil && <ForYouSection />}
          </View>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}
const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: { padding: 32, paddingTop: 16, gap: 28, width: '100%', maxWidth: 1200, alignSelf: 'center' },
  mobile: { paddingHorizontal: 16, paddingTop: 0, paddingBottom: 24, gap: 26 },
});
