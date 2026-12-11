import { View, Text, TextInput, Pressable, StyleSheet } from 'react-native';
import Feather from '@expo/vector-icons/Feather';
import { colors, fonts } from '../lib/theme';

/** value contiene el texto, onChangeText lo actualiza y onBuscar envía la búsqueda. */
export default function SearchBar({ value = '', onChangeText, onBuscar, placeholder = 'Busca un artista...' }) {
  return (
    <View style={styles.bar}>
      <Feather name="search" size={18} color={colors.muted} style={{ marginLeft: 6 }} />
      <TextInput
        accessibilityLabel="Buscar artista"
        placeholder={placeholder}
        placeholderTextColor={colors.muted}
        value={value}
        onChangeText={onChangeText}
        onSubmitEditing={onBuscar}
        returnKeyType="search"
        autoCorrect={false}
        autoCapitalize="none"
        style={styles.input}
      />
      <Pressable accessibilityRole="button" onPress={onBuscar} style={({ pressed }) => [styles.button, pressed && { opacity: 0.75 }]}>
        <Text style={styles.buttonText}>Buscar</Text>
      </Pressable>
    </View>
  );
}
const styles = StyleSheet.create({
  bar: { flexDirection: 'row', alignItems: 'center', gap: 8, padding: 5, borderWidth: 1, borderColor: colors.border, borderRadius: 9, backgroundColor: colors.card },
  input: { flex: 1, minWidth: 0, height: 38, fontFamily: fonts.regular, fontSize: 12, color: colors.text, padding: 4 },
  button: { minHeight: 38, paddingHorizontal: 16, justifyContent: 'center', borderRadius: 7, backgroundColor: colors.primary },
  buttonText: { fontFamily: fonts.bold, fontSize: 12, color: '#FFFFFF' },
});
