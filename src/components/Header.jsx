import { View, Pressable, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import Logo from './Logo';
import { colors } from '../lib/theme';

/** Cabecera con el logo y acceso a Inicio. */
export default function Header() {
  return (
    <View style={styles.header}>
      <Pressable onPress={() => router.replace('/')} accessibilityRole="button" accessibilityLabel="Ir a Inicio">
        <Logo />
      </Pressable>
    </View>
  );
}
const styles = StyleSheet.create({
  header: {
    height: 76, paddingHorizontal: 20, justifyContent: 'center',
    alignItems: 'flex-start', backgroundColor: colors.background,
  },
});
