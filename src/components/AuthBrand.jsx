import { View, Text, Pressable, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import Logo from './Logo';
import { colors, fonts } from '../lib/theme';

export default function AuthBrand({ esMovil = false, registro = false }) {
  return (
    <View style={[styles.brand, registro && styles.registerBrand, esMovil && styles.mobile]}>
      <View pointerEvents="none" style={[styles.circle, esMovil && styles.circleMobile]} />
      {registro && !esMovil && <View pointerEvents="none" style={styles.circleTop} />}
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Ir a Inicio"
        onPress={() => router.replace('/')}
        style={[styles.logo, registro && styles.registerLogo, esMovil && styles.logoMobile]}
      >
        <Logo ancho={esMovil || registro ? 160 : 180} transparente />
      </Pressable>
      <Text style={[styles.title, registro && styles.registerTitle, esMovil && styles.titleMobile]}>
        {registro
          ? 'Crea tu perfil y deja de escuchar lo mismo que todo el mundo.'
          : 'Tu puerta de entrada a la escena underground española.'}
      </Text>
      <Text style={[styles.description, registro && styles.registerDescription]}>
        {registro
          ? 'Personaliza tus gustos para recibir recomendaciones de artistas under de España.'
          : 'Descubre artistas de trap, rap y reggaetón antes de que se hagan famosos.'}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  brand: {
    width: '45%',
    backgroundColor: '#060606',
    paddingHorizontal: 46,
    paddingTop: 50,
    paddingBottom: 64,
    overflow: 'hidden',
  },
  registerBrand: { width: '36%', paddingHorizontal: 38, paddingTop: 44 },
  registerLogo: { marginBottom: 38 },
  registerTitle: { fontSize: 24, lineHeight: 28 },
  registerDescription: { marginTop: 8 },
  circleTop: {
    position: 'absolute',
    width: 150,
    height: 150,
    borderRadius: 75,
    backgroundColor: '#1C090C',
    right: -35,
    top: -40,
  },
  mobile: {
    width: '100%',
    flexShrink: 0,
    paddingHorizontal: 24,
    paddingTop: 28,
    paddingBottom: 30,
  },
  logo: { alignSelf: 'flex-start', marginBottom: 46 },
  logoMobile: { marginBottom: 26 },
  title: {
    maxWidth: 360,
    color: colors.text,
    fontFamily: fonts.bold,
    fontSize: 26,
    lineHeight: 32,
  },
  titleMobile: { fontSize: 24, lineHeight: 30, maxWidth: 400 },
  description: {
    maxWidth: 340,
    marginTop: 22,
    color: colors.muted,
    fontFamily: fonts.regular,
    fontSize: 13,
    lineHeight: 18,
  },
  circle: {
    position: 'absolute',
    width: 290,
    height: 290,
    borderRadius: 145,
    backgroundColor: '#260A0E',
    left: -85,
    bottom: -34,
  },
  circleMobile: {
    width: 180,
    height: 180,
    borderRadius: 90,
    left: undefined,
    right: -100,
    bottom: -75,
  },
});
