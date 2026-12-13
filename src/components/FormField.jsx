import { useState } from 'react';
import { View, Text, TextInput, Pressable, StyleSheet } from 'react-native';
import Feather from '@expo/vector-icons/Feather';
import { colors, fonts } from '../lib/theme';

/**
 * @param {{
 *   label: string,
 *   value: string,
 *   onChangeText: (value: string) => void,
 *   placeholder?: string,
 *   password?: boolean,
 *   date?: boolean,
 *   inputRef?: import('react').Ref<import('react-native').TextInputInstance>,
 *   inputProps?: import('react-native').TextInputProps
 * }} props
 */
export default function FormField({
  label,
  value,
  onChangeText,
  placeholder = '',
  password = false,
  date = false,
  inputRef = undefined,
  inputProps = {},
}) {
  const [visible, setVisible] = useState(false);
  const [focused, setFocused] = useState(false);

  return (
    <View style={styles.field}>
      <Text style={styles.label}>{label}</Text>
      <View style={[styles.control, focused && styles.focused]}>
        <TextInput
          {...inputProps}
          ref={inputRef}
          accessibilityLabel={label}
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={colors.muted}
          secureTextEntry={password && !visible}
          autoCapitalize="none"
          autoCorrect={false}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          style={styles.input}
        />
        {password && (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={`${visible ? 'Ocultar' : 'Mostrar'} ${label.toLowerCase()}`}
            onPress={() => setVisible(!visible)}
            style={styles.iconButton}
          >
            <Feather name={visible ? 'eye-off' : 'eye'} size={15} color={colors.muted} />
          </Pressable>
        )}
        {date && (
          <View pointerEvents="none" style={styles.dateIcon}>
            <Feather name="calendar" size={15} color={colors.muted} />
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  field: { flex: 1, minWidth: 0, gap: 6 },
  label: { color: colors.text, fontFamily: fonts.regular, fontSize: 11, lineHeight: 15 },
  control: {
    minHeight: 42,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 8,
    backgroundColor: colors.card,
    flexDirection: 'row',
    alignItems: 'center',
  },
  focused: { borderColor: colors.primary },
  input: {
    flex: 1,
    minWidth: 0,
    minHeight: 40,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontFamily: fonts.regular,
    fontSize: 12,
    color: colors.text,
  },
  iconButton: { width: 42, minHeight: 42, alignItems: 'center', justifyContent: 'center' },
  dateIcon: { paddingRight: 12 },
});
