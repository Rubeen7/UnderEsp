import { View, Text, Pressable, ScrollView, StyleSheet, useWindowDimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router, useLocalSearchParams } from 'expo-router';
import Header from '../components/Header';
import Navbar from '../components/Navbar';
import ExploreSection from '../components/ExploreSection';
import { colors, fonts } from '../lib/theme';

const titulos = {
  explorar: 'Explorar',
  favoritos: 'Favoritos',
  perfil: 'Perfil',
  novedades: 'Novedades',
  proponer: 'Proponer artista',
};

export default function Seccion() {
  const { seccion: parametro } = useLocalSearchParams();
  const seccion = Array.isArray(parametro) ? parametro[0] : parametro;
  const { width } = useWindowDimensions();
  const esMovil = width < 768;

  if (seccion === 'explorar') {
    return (
      <SafeAreaView style={styles.screen}>
        {esMovil && <Header />}
        <View style={[styles.layout, esMovil && styles.mobile]}>
          <Navbar esMovil={esMovil} actual="Explorar" mostrarLogo />
          <ScrollView style={styles.scroll} keyboardShouldPersistTaps="handled">
            <ExploreSection esMovil={esMovil} />
          </ScrollView>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.screen}>
      <Header />
      <ScrollView contentContainerStyle={styles.content}>
        <Pressable
          accessibilityRole="button"
          onPress={() => router.replace('/')}
          style={{ paddingVertical: 12 }}
        >
          <Text style={styles.back}>← Volver a Inicio</Text>
        </Pressable>
        <View style={{ gap: 12 }}>
          <Text accessibilityRole="header" style={styles.title}>
            {titulos[seccion] || 'Página no disponible'}
          </Text>
          {titulos[seccion] && (
            <Text style={styles.message}>Esta sección estará disponible próximamente.</Text>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  layout: { flex: 1, flexDirection: 'row', overflow: 'hidden' },
  mobile: { flexDirection: 'column-reverse' },
  scroll: { flex: 1 },
  content: { padding: 24, gap: 24, maxWidth: 1100, width: '100%', alignSelf: 'center' },
  back: { color: colors.primary, fontFamily: fonts.regular, fontSize: 14 },
  title: { color: colors.text, fontFamily: fonts.bold, fontSize: 26 },
  message: { color: colors.muted, fontFamily: fonts.regular, fontSize: 14, lineHeight: 22 },
});
