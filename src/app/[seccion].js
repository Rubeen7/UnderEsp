import { View, Text, Pressable, ScrollView, StyleSheet, useWindowDimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router, useLocalSearchParams } from 'expo-router';
import Header from '../components/Header';
import { colors, fonts } from '../lib/theme';

// Destinos sencillos para el menú. Se sustituirán por sus pantallas completas.
const titulos = {
  explorar: 'Explorar', favoritos: 'Favoritos', perfil: 'Perfil',
};
export default function Seccion() {
  const { seccion } = useLocalSearchParams();
  const { width } = useWindowDimensions();
  const esMovil = width < 768;

  if (seccion === 'explorar') {
    return (
      <SafeAreaView style={styles.exploreScreen}>
        <View style={[styles.exploreLayout, esMovil && styles.exploreMobile]}>
          <View style={[styles.sidebar, esMovil && styles.sidebarMobile]}>
            <Text style={styles.boxLabel}>Sidebar</Text>
            {/* Aquí faltan las cajas del logo y de los elementos del menú. */}
            <Pressable onPress={() => router.replace('/')} accessibilityRole="button">
              <Text style={styles.homeLink}>Volver a Inicio</Text>
            </Pressable>
          </View>

          <ScrollView style={styles.exploreScroll} contentContainerStyle={styles.exploreContent}>
            <View style={styles.heroSection}>
              <Text style={styles.boxLabel}>Hero section</Text>
              {/* Pendiente: título, descripción, filtros y buscador. */}
            </View>

            <View style={styles.artistsSection}>
              <Text style={styles.boxLabel}>Artists section</Text>
              <View style={styles.cardsRow}>
               
                <View style={styles.artistCard}>
                  <Text style={styles.boxLabel}>ArtistCard 1</Text>
                  <View style={styles.profileButton}>
                    <Text style={styles.profileButtonLabel}>Perfil Button</Text>
                  </View>
                </View>
                <View style={styles.artistCard}>
                  <Text style={styles.boxLabel}>ArtistCard 2</Text>
                  <View style={styles.profileButton}>
                    <Text style={styles.profileButtonLabel}>Perfil Button</Text>
                  </View>
                </View>
                <View style={styles.artistCard}>
                  <Text style={styles.boxLabel}>ArtistCard 3</Text>
                  <View style={styles.profileButton}>
                    <Text style={styles.profileButtonLabel}>Perfil Button</Text>
                  </View>
                </View>
              </View>
              {/* Falta dividir las tarjetas por dentro y completar la cuadrícula. */}
            </View>
          </ScrollView>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }}>
      <Header />
      <ScrollView contentContainerStyle={styles.content}>
        <Pressable accessibilityRole="button" onPress={() => router.replace('/')} style={{ paddingVertical: 12 }}>
          <Text style={styles.back}>← Volver a Inicio</Text>
        </Pressable>
        <View style={{ gap: 12 }}>
          <Text accessibilityRole="header" style={styles.title}>{titulos[seccion] || 'Página no disponible'}</Text>
          {titulos[seccion] && (
            <Text style={styles.message}>Esta sección estará disponible próximamente.</Text>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
const styles = StyleSheet.create({
  exploreScreen: { flex: 1, backgroundColor: '#E5E7EB' },
  exploreLayout: { flex: 1, flexDirection: 'row' },
  exploreMobile: { flexDirection: 'column-reverse' },
  sidebar: { width: 180, backgroundColor: '#F9A8D4', padding: 20, gap: 24 },
  sidebarMobile: { width: '100%', padding: 16, gap: 8 },
  exploreScroll: { flex: 1 },
  exploreContent: { padding: 20, gap: 20 },
  heroSection: { minHeight: 160, padding: 20, backgroundColor: '#93C5FD' },
  artistsSection: { minHeight: 320, padding: 20, gap: 20, backgroundColor: '#86EFAC' },
  cardsRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 16 },
  artistCard: {
    width: 150,
    minHeight: 180,
    padding: 12,
    backgroundColor: '#FDBA74',
    justifyContent: 'center',
    alignItems: 'center',
  },
  boxLabel: { fontSize: 18, fontWeight: 'bold', color: '#172033' },
  profileButton: {
    width: '100%',
    minHeight: 36,
    marginTop: 'auto',
    backgroundColor: '#C4B5FD',
    justifyContent: 'center',
    alignItems: 'center',
  },
  profileButtonLabel: { fontSize: 14, color: '#172033' },
  homeLink: { fontSize: 14, color: '#172033', textDecorationLine: 'underline' },

  content: { padding: 24, gap: 24, maxWidth: 1100, width: '100%', alignSelf: 'center' },
  back: { color: colors.primary, fontFamily: fonts.regular, fontSize: 14 },
  title: { color: colors.text, fontFamily: fonts.bold, fontSize: 26 },
  message: { color: colors.muted, fontFamily: fonts.regular, fontSize: 14, lineHeight: 22 },
});
