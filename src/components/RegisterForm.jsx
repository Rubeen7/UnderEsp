import { useState } from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import FormField from './FormField';
import FormSelect from './FormSelect';
import FormCheckbox from './FormCheckbox';
import { obtenerUbicaciones } from '../services/ubicaciones';
import useDatosRemotos from '../hooks/useDatosRemotos';
import EstadoCarga from './EstadoCarga';
import { formatearFecha, validarRegistro } from '../lib/registro';
import { generos } from '../lib/catalogo';
import { colors, fonts } from '../lib/theme';

const datosIniciales = {
  usuario: '',
  email: '',
  contrasena: '',
  confirmacion: '',
  fecha: '',
  genero: '',
  comunidad: '',
  provincia: '',
  terminos: false,
  novedades: false,
};

export default function RegisterForm({ esMovil = false }) {
  const {
    datos: provinciasPorComunidad,
    cargando,
    error,
    reintentar,
  } = useDatosRemotos(obtenerUbicaciones, {});
  const [datos, setDatos] = useState(datosIniciales);
  const [aviso, setAviso] = useState('');

  function cambiar(campo, valor) {
    setDatos((anteriores) => ({ ...anteriores, [campo]: valor }));
    setAviso('');
  }

  function cambiarComunidad(comunidad) {
    setDatos((anteriores) => ({ ...anteriores, comunidad, provincia: '' }));
    setAviso('');
  }

  function crearCuenta() {
    if (cargando || error) return;
    const errorValidacion = validarRegistro(datos, provinciasPorComunidad);
    // No se envían ni guardan datos hasta conectar el servicio de registro.
    setAviso(
      errorValidacion ||
        'El registro estará disponible próximamente. Todavía no se ha creado ninguna cuenta.'
    );
  }

  const fila = [styles.row, esMovil && styles.column];

  return (
    <View style={[styles.card, esMovil && styles.cardMobile]}>
      <Text accessibilityRole="header" style={styles.title}>
        Crear cuenta
      </Text>
      <Text style={styles.description}>Completa tus datos para empezar en UnderEsp.</Text>
      <View style={styles.fields}>
        <View style={fila}>
          <FormField
            label="Nombre de usuario"
            value={datos.usuario}
            onChangeText={(valor) => cambiar('usuario', valor)}
            placeholder="ej. ruben20"
            inputProps={{ autoComplete: 'username' }}
          />
          <FormField
            label="Correo electrónico"
            value={datos.email}
            onChangeText={(valor) => cambiar('email', valor)}
            placeholder="tu@email.com"
            inputProps={{ autoComplete: 'email', keyboardType: 'email-address' }}
          />
        </View>
        <View style={fila}>
          <FormField
            label="Contraseña"
            value={datos.contrasena}
            onChangeText={(valor) => cambiar('contrasena', valor)}
            placeholder="••••••••"
            password
            inputProps={{
              autoComplete: 'new-password',
              accessibilityHint: 'Al menos 8 caracteres',
            }}
          />
          <FormField
            label="Confirmar contraseña"
            value={datos.confirmacion}
            onChangeText={(valor) => cambiar('confirmacion', valor)}
            placeholder="••••••••"
            password
            inputProps={{ autoComplete: 'new-password' }}
          />
        </View>
        <View style={fila}>
          <FormField
            label="Fecha de nacimiento"
            value={datos.fecha}
            onChangeText={(valor) => cambiar('fecha', formatearFecha(valor))}
            placeholder="dd/mm/aaaa"
            date
            inputProps={{
              keyboardType: 'number-pad',
              maxLength: 10,
              accessibilityHint: 'Día, mes y año, por ejemplo 15/06/2000',
            }}
          />
          <FormSelect
            label="Género favorito"
            value={datos.genero}
            options={generos}
            onChange={(valor) => cambiar('genero', valor)}
          />
        </View>
        <View style={fila}>
          <FormSelect
            label="Comunidad autónoma"
            value={datos.comunidad}
            options={Object.keys(provinciasPorComunidad)}
            onChange={cambiarComunidad}
            placeholder="Selecciona tu comunidad"
            disabled={cargando || error}
          />
          <FormSelect
            label="Provincia"
            value={datos.provincia}
            options={provinciasPorComunidad[datos.comunidad] || []}
            onChange={(valor) => cambiar('provincia', valor)}
            placeholder="Selecciona tu provincia"
            disabled={cargando || error || !datos.comunidad}
          />
        </View>
      </View>
      {(cargando || error) && (
        <EstadoCarga cargando={cargando} onReintentar={reintentar} recurso="las ubicaciones" />
      )}
      <View style={styles.consents}>
        <FormCheckbox
          label="Acepto los términos y condiciones"
          checked={datos.terminos}
          onChange={(valor) => cambiar('terminos', valor)}
        />
        <FormCheckbox
          label="Quiero recibir novedades y recomendaciones"
          checked={datos.novedades}
          onChange={(valor) => cambiar('novedades', valor)}
        />
      </View>
      {aviso !== '' && (
        <Text accessibilityRole="alert" accessibilityLiveRegion="polite" style={styles.notice}>
          {aviso}
        </Text>
      )}
      <Pressable
        accessibilityRole="button"
        disabled={cargando || error}
        aria-disabled={cargando || error}
        onPress={crearCuenta}
        style={({ pressed }) => [styles.submit, (pressed || cargando || error) && styles.pressed]}
      >
        <Text style={styles.submitText}>Crear cuenta</Text>
      </Pressable>
      <View style={styles.login}>
        <Text style={styles.loginText}>¿Ya tienes cuenta?</Text>
        <Pressable
          accessibilityRole="link"
          onPress={() => router.replace('/about')}
          style={styles.loginLink}
        >
          <Text style={styles.loginLinkText}>Inicia sesión</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '100%',
    maxWidth: 560,
    minHeight: 552,
    padding: 28,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 14,
    backgroundColor: colors.surface,
  },
  cardMobile: { padding: 20, minHeight: 0 },
  title: { color: colors.text, fontFamily: fonts.bold, fontSize: 23, lineHeight: 30 },
  description: {
    marginTop: 4,
    marginBottom: 20,
    color: colors.muted,
    fontFamily: fonts.regular,
    fontSize: 12,
    lineHeight: 18,
  },
  fields: { gap: 12 },
  row: { flexDirection: 'row', gap: 16 },
  column: { flexDirection: 'column', gap: 14 },
  consents: { marginTop: 12, marginBottom: 12 },
  notice: {
    marginBottom: 16,
    color: colors.text,
    fontFamily: fonts.regular,
    fontSize: 12,
    lineHeight: 18,
  },
  submit: {
    minHeight: 44,
    backgroundColor: colors.primary,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  pressed: { opacity: 0.8 },
  submitText: { color: '#FFFFFF', fontFamily: fonts.bold, fontSize: 13 },
  login: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 8,
  },
  loginText: { color: colors.muted, fontFamily: fonts.regular, fontSize: 11 },
  loginLink: { minHeight: 44, justifyContent: 'center' },
  loginLinkText: { color: colors.primary, fontFamily: fonts.bold, fontSize: 11 },
});
