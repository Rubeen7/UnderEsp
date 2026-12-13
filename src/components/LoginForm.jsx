import { useRef, useState } from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import FormField from './FormField';
import FormCheckbox from './FormCheckbox';
import { colors, fonts } from '../lib/theme';

export default function LoginForm() {
  const [usuario, setUsuario] = useState('');
  const [contrasena, setContrasena] = useState('');
  const [recordar, setRecordar] = useState(false);
  const [aviso, setAviso] = useState('');
  const usuarioRef = useRef(null);
  const contrasenaRef = useRef(null);

  function entrar() {
    if (!usuario.trim()) {
      setAviso('Introduce tu correo o nombre de usuario.');
      usuarioRef.current?.focus();
      return;
    }
    if (!contrasena) {
      setAviso('Introduce tu contraseña.');
      contrasenaRef.current?.focus();
      return;
    }
    // Pendiente de conectar con Supabase Auth.
    setAviso('El inicio de sesión estará disponible próximamente.');
  }

  return (
    <View style={styles.card}>
      <Text accessibilityRole="header" style={styles.title}>
        Iniciar sesión
      </Text>
      <Text style={styles.description}>Entra para seguir descubriendo música.</Text>
      <View style={styles.fields}>
        <FormField
          label="Correo o usuario"
          value={usuario}
          onChangeText={(valor) => {
            setUsuario(valor);
            setAviso('');
          }}
          placeholder="tu@email.com"
          inputRef={usuarioRef}
          inputProps={{
            autoComplete: 'username',
            returnKeyType: 'next',
            onSubmitEditing: () => contrasenaRef.current?.focus(),
          }}
        />
        <FormField
          label="Contraseña"
          value={contrasena}
          onChangeText={(valor) => {
            setContrasena(valor);
            setAviso('');
          }}
          placeholder="••••••••"
          password
          inputRef={contrasenaRef}
          inputProps={{
            autoComplete: 'current-password',
            returnKeyType: 'go',
            onSubmitEditing: entrar,
          }}
        />
      </View>
      <View style={styles.options}>
        <FormCheckbox
          label="Guardar inicio de sesión"
          checked={recordar}
          onChange={setRecordar}
          compacto
        />
        <Pressable
          accessibilityRole="button"
          onPress={() => setAviso('La recuperación de contraseña estará disponible próximamente.')}
          style={styles.recovery}
        >
          <Text style={styles.linkText}>¿Has olvidado la contraseña?</Text>
        </Pressable>
      </View>
      {aviso !== '' && (
        <Text accessibilityRole="alert" accessibilityLiveRegion="polite" style={styles.notice}>
          {aviso}
        </Text>
      )}
      <Pressable
        accessibilityRole="button"
        onPress={entrar}
        style={({ pressed }) => [styles.submit, pressed && styles.pressed]}
      >
        <Text style={styles.submitText}>Entrar</Text>
      </Pressable>
      <View style={styles.register}>
        <Text style={styles.registerText}>¿No tienes cuenta?</Text>
        <Pressable
          accessibilityRole="link"
          onPress={() => router.push('/registro')}
          style={styles.registerLink}
        >
          <Text style={styles.registerLinkText}>Regístrate</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '100%',
    maxWidth: 360,
    minHeight: 420,
    padding: 28,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 14,
  },
  title: { color: colors.text, fontFamily: fonts.bold, fontSize: 23, lineHeight: 30 },
  description: {
    marginTop: 4,
    marginBottom: 24,
    color: colors.muted,
    fontFamily: fonts.regular,
    fontSize: 12,
    lineHeight: 18,
  },
  fields: { gap: 12, marginBottom: 6 },
  options: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'space-between',
    columnGap: 6,
    marginBottom: 6,
  },
  recovery: { minHeight: 44, justifyContent: 'center' },
  linkText: { color: colors.primary, fontFamily: fonts.regular, fontSize: 10 },
  notice: {
    color: colors.text,
    fontFamily: fonts.regular,
    fontSize: 12,
    lineHeight: 18,
    marginBottom: 14,
  },
  submit: {
    minHeight: 44,
    backgroundColor: colors.primary,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pressed: { opacity: 0.8 },
  submitText: { color: '#FFFFFF', fontFamily: fonts.bold, fontSize: 13 },
  register: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginTop: 8,
  },
  registerText: { color: colors.muted, fontFamily: fonts.regular, fontSize: 11 },
  registerLink: { minHeight: 44, justifyContent: 'center' },
  registerLinkText: { color: colors.primary, fontFamily: fonts.bold, fontSize: 11 },
});
