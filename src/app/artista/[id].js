import { Text, Pressable, ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import Header from '../../components/Header';
import { colors, fonts } from '../../lib/theme';

// Pantalla provisional hasta que estén disponibles los perfiles.
export default function PerfilArtista() {
  function volver() {
    if (router.canGoBack()) router.back();
    else router.replace('/explorar');
  }

  return (
    <SafeAreaView style={styles.screen}>
      <Header />
      <ScrollView contentContainerStyle={styles.content}>
        <Pressable accessibilityRole="button" onPress={volver} style={styles.back}>
          <Text style={styles.backText}>← Volver a Explorar</Text>
        </Pressable>
        <Text accessibilityRole="header" style={styles.title}>
          Perfil en construcción
        </Text>
        <Text style={styles.message}>Este perfil estará disponible próximamente.</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: { width: '100%', maxWidth: 900, alignSelf: 'center', padding: 24, gap: 20 },
  back: { minHeight: 44, justifyContent: 'center' },
  backText: { color: colors.primary, fontFamily: fonts.regular, fontSize: 14 },
  title: { color: colors.text, fontFamily: fonts.bold, fontSize: 28 },
  message: { color: colors.muted, fontFamily: fonts.regular, fontSize: 14, lineHeight: 22 },
});
