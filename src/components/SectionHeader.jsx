import { View, Text, Pressable, StyleSheet } from 'react-native';
import { colors, fonts } from '../lib/theme';

export default function SectionHeader({ texto = 'Descubrimientos', onVerTodos = undefined }) {
  return (
    <View style={styles.header}>
      <Text accessibilityRole="header" style={styles.title}>
        {texto}
      </Text>
      {onVerTodos && (
        <Pressable
          accessibilityRole="button"
          onPress={onVerTodos}
          style={{ minHeight: 36, justifyContent: 'center' }}
        >
          <Text style={styles.link}>Ver todos</Text>
        </Pressable>
      )}
    </View>
  );
}
const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
    marginBottom: 16,
  },
  title: { flex: 1, fontFamily: fonts.bold, fontSize: 18, color: colors.text },
  link: { fontFamily: fonts.regular, fontSize: 12, color: colors.primary },
});
