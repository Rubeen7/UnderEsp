import { useRef, useState } from 'react';
import { View, Text, Pressable, Modal, ScrollView, StyleSheet } from 'react-native';
import Feather from '@expo/vector-icons/Feather';
import { colors, fonts } from '../lib/theme';

export default function FormSelect({
  label,
  value,
  options,
  onChange,
  placeholder = 'Selecciona una opción',
  disabled = false,
}) {
  const [open, setOpen] = useState(false);
  const trigger = useRef(null);

  function close() {
    setOpen(false);
    trigger.current?.focus?.();
  }

  return (
    <View style={styles.field}>
      <Text style={styles.label}>{label}</Text>
      <Pressable
        ref={trigger}
        accessibilityRole="button"
        accessibilityLabel={`${label}: ${value || placeholder}`}
        aria-expanded={open}
        aria-disabled={disabled}
        disabled={disabled}
        onPress={() => setOpen(true)}
        style={[styles.control, disabled && styles.disabled]}
      >
        <Text numberOfLines={1} style={[styles.value, !value && styles.placeholder]}>
          {value || placeholder}
        </Text>
        <Feather name="chevron-down" size={15} color={colors.muted} />
      </Pressable>
      <Modal visible={open} transparent animationType="none" onRequestClose={close}>
        <View style={styles.overlay}>
          <Pressable accessible={false} onPress={close} style={StyleSheet.absoluteFill} />
          <View accessibilityViewIsModal style={styles.dialog}>
            <View style={styles.header}>
              <Text accessibilityRole="header" style={styles.title}>
                {label}
              </Text>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Cerrar opciones"
                onPress={close}
                style={styles.close}
              >
                <Feather name="x" size={20} color={colors.text} />
              </Pressable>
            </View>
            <ScrollView keyboardShouldPersistTaps="handled">
              {options.map((option) => (
                <Pressable
                  key={option}
                  accessibilityRole="button"
                  accessibilityLabel={option}
                  aria-pressed={value === option}
                  onPress={() => {
                    onChange(option);
                    close();
                  }}
                  style={({ pressed }) => [
                    styles.option,
                    (pressed || value === option) && styles.selected,
                  ]}
                >
                  <Text style={styles.optionText}>{option}</Text>
                  {value === option && <Feather name="check" size={18} color={colors.primary} />}
                </Pressable>
              ))}
            </ScrollView>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  field: { flex: 1, minWidth: 0, gap: 6 },
  label: { color: colors.text, fontFamily: fonts.regular, fontSize: 11, lineHeight: 15 },
  control: {
    minHeight: 44,
    paddingHorizontal: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 8,
    backgroundColor: colors.card,
  },
  disabled: { opacity: 0.5 },
  value: { flex: 1, color: colors.text, fontFamily: fonts.regular, fontSize: 12 },
  placeholder: { color: colors.muted },
  overlay: {
    flex: 1,
    padding: 24,
    backgroundColor: 'rgba(0,0,0,0.75)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  dialog: {
    width: '100%',
    maxWidth: 420,
    maxHeight: '75%',
    padding: 16,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  title: { flex: 1, fontFamily: fonts.bold, fontSize: 18, color: colors.text },
  close: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center' },
  option: {
    minHeight: 44,
    padding: 12,
    borderRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  selected: { backgroundColor: '#301217' },
  optionText: { flex: 1, fontFamily: fonts.regular, fontSize: 14, color: colors.text },
});
