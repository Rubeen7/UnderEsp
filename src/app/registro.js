import { View, Text, Pressable, ScrollView, StyleSheet, useWindowDimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';

export default function Registro() {
  const { width } = useWindowDimensions();
  const esMovil = width < 768;

  return (
    <SafeAreaView style={styles.screen}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Las dos secciones se colocan en columna en móvil. */}
        <View style={[styles.page, esMovil && styles.column]}>
          <View style={[styles.brandSection, esMovil && styles.sectionMobile]}>
            <Text style={styles.sectionLabel}>Brand section</Text>

            <View style={[styles.box, styles.logo]}>
              <Text style={styles.label}>Logo</Text>
            </View>
            <View style={[styles.box, styles.brandTitle]}>
              <Text style={styles.label}>Brand title</Text>
            </View>
            <View style={[styles.box, styles.brandDescription]}>
              <Text style={styles.label}>Brand description</Text>
            </View>
          </View>

          <View style={[styles.registerArea, esMovil && styles.sectionMobile]}>
            <View style={styles.registerSection}>
              <Text style={styles.sectionLabel}>Register section</Text>

              <View style={[styles.box, styles.formTitle]}>
                <Text style={styles.label}>Form title</Text>
              </View>
              <View style={[styles.box, styles.formDescription]}>
                <Text style={styles.label}>Form description</Text>
              </View>

              {/* Cada fila reserva el espacio para dos campos. */}
              <View style={[styles.row, esMovil && styles.column]}>
                <View style={[styles.box, styles.field, styles.formInput]}>
                  <Text style={styles.label}>Form input</Text>
                  <Text style={styles.detail}>Nombre de usuario</Text>
                </View>
                <View style={[styles.box, styles.field, styles.formInput]}>
                  <Text style={styles.label}>Form input</Text>
                  <Text style={styles.detail}>Correo electrónico</Text>
                </View>
              </View>

              <View style={[styles.row, esMovil && styles.column]}>
                <View style={[styles.box, styles.field, styles.passwordInput]}>
                  <Text style={styles.label}>Password input</Text>
                  <Text style={styles.detail}>Contraseña</Text>
                </View>
                <View style={[styles.box, styles.field, styles.passwordInput]}>
                  <Text style={styles.label}>Password input</Text>
                  <Text style={styles.detail}>Confirmar contraseña</Text>
                </View>
              </View>

              <View style={[styles.row, esMovil && styles.column]}>
                <View style={[styles.box, styles.field, styles.dateInput]}>
                  <Text style={styles.label}>Date input</Text>
                  <Text style={styles.detail}>Fecha de nacimiento</Text>
                </View>
                <View style={[styles.box, styles.field, styles.selectInput]}>
                  <Text style={styles.label}>Select input</Text>
                  <Text style={styles.detail}>Género</Text>
                </View>
              </View>

              <View style={[styles.row, esMovil && styles.column]}>
                <View style={[styles.box, styles.field, styles.locationInput]}>
                  <Text style={styles.label}>Location input</Text>
                  <Text style={styles.detail}>Comunidad autónoma</Text>
                </View>
                <View style={[styles.box, styles.field, styles.locationInput]}>
                  <Text style={styles.label}>Location input</Text>
                  <Text style={styles.detail}>Provincia</Text>
                </View>
              </View>

              <View style={[styles.box, styles.agreeCheckbox]}>
                <Text style={styles.label}>Agree checkbox 1</Text>
              </View>
              <View style={[styles.box, styles.agreeCheckbox]}>
                <Text style={styles.label}>Agree checkbox 2</Text>
              </View>
              <View style={[styles.box, styles.enterButton]}>
                <Text style={styles.label}>Enter button</Text>
              </View>
              <Pressable
                style={[styles.box, styles.loginLink]}
                accessibilityRole="link"
                onPress={() => router.replace('/about')}
              >
                <Text style={styles.label}>Login link</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#DBEAFE' },
  scrollContent: { flexGrow: 1 },
  page: { flexGrow: 1, flexDirection: 'row' },
  row: { flexDirection: 'row', gap: 12 },
  column: { flexDirection: 'column' },

  brandSection: {
    flex: 1,
    backgroundColor: '#93C5FD',
    padding: 32,
    gap: 20,
  },
  registerArea: {
    flex: 2,
    backgroundColor: '#C4B5FD',
    padding: 32,
    justifyContent: 'center',
    alignItems: 'center',
  },
  // En móvil, la altura depende del contenido y no del reparto de columnas.
  sectionMobile: { flex: 0, flexBasis: 'auto', width: '100%', padding: 16 },
  registerSection: {
    width: '100%',
    maxWidth: 560,
    backgroundColor: '#F9A8D4',
    padding: 20,
    gap: 12,
  },

  sectionLabel: { fontSize: 20, fontWeight: 'bold', color: '#172033' },
  label: { fontSize: 16, color: '#172033', textAlign: 'center' },
  detail: { fontSize: 12, color: '#172033', textAlign: 'center' },
  box: { padding: 12, justifyContent: 'center', alignItems: 'center', gap: 4 },
  field: { flex: 1, minHeight: 65 },

  logo: { width: 150, minHeight: 60, backgroundColor: '#FDE68A' },
  brandTitle: { minHeight: 100, maxWidth: 340, backgroundColor: '#FDBA74' },
  brandDescription: { minHeight: 80, maxWidth: 340, backgroundColor: '#86EFAC' },
  formTitle: { minHeight: 50, backgroundColor: '#FDBA74' },
  formDescription: { minHeight: 45, backgroundColor: '#FDE68A' },
  formInput: { backgroundColor: '#67E8F9' },
  passwordInput: { backgroundColor: '#86EFAC' },
  dateInput: { backgroundColor: '#FDBA74' },
  selectInput: { backgroundColor: '#93C5FD' },
  locationInput: { backgroundColor: '#A5B4FC' },
  agreeCheckbox: { minHeight: 40, backgroundColor: '#BEF264' },
  enterButton: { minHeight: 45, backgroundColor: '#FCA5A5' },
  loginLink: { minHeight: 40, backgroundColor: '#DDD6FE' },
});
