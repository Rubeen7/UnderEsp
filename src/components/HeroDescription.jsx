import { Text, StyleSheet } from 'react-native';
import { colors, fonts } from '../lib/theme';

/** texto permite cambiar la descripción de la portada. */
export default function HeroDescription({ texto = 'Encuentra nuevas voces del trap, rap y reggaetón de la escena española.' }) {
  return <Text style={styles.description}>{texto}</Text>;
}
const styles = StyleSheet.create({
  description: { color: colors.muted, fontFamily: fonts.regular, fontSize: 13, lineHeight: 19, maxWidth: 540 },
});
