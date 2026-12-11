import { View, StyleSheet } from 'react-native';
import NavItems from './NavItems';
import { colors } from '../lib/theme';

/** esMovil adapta el menú. actual indica la pantalla activa. */
export default function Navbar({ esMovil = false, actual = 'Inicio' }) {
  return (
    <View style={[styles.navbar, esMovil ? styles.mobile : styles.desktop]}>
      <NavItems esMovil={esMovil} actual={actual} />
    </View>
  );
}
const styles = StyleSheet.create({
  navbar: { backgroundColor: colors.background, borderColor: '#222222' },
  desktop: { width: 190, padding: 12, borderRightWidth: 1 },
  mobile: { width: '100%', paddingHorizontal: 8, paddingVertical: 4, borderTopWidth: 1 },
});
