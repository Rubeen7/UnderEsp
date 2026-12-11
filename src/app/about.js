import { View, Text, Pressable, ScrollView, StyleSheet, useWindowDimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';

export default function Login() {
  const { width } = useWindowDimensions();
  const esMovil = width < 768;

  return (
    <SafeAreaView style={styles.screen}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* En escritorio son dos columnas; en móvil se apilan. */}
        <View style={[styles.page, esMovil && styles.pageMobile]}>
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

          <View style={[styles.loginArea, esMovil && styles.sectionMobile]}>
            {/* Estas cajas marcan el espacio de los futuros componentes. */}
            <View style={styles.loginSection}>
              <Text style={styles.sectionLabel}>Login section</Text>

              <View style={[styles.box, styles.loginTitle]}>
                <Text style={styles.label}>Login title</Text>
              </View>
              <View style={[styles.box, styles.loginDescription]}>
                <Text style={styles.label}>Login description</Text>
              </View>
              <View style={[styles.box, styles.formInput]}>
                <Text style={styles.label}>Form input</Text>
              </View>
              <View style={[styles.box, styles.passwordInput]}>
                <Text style={styles.label}>Password input</Text>
              </View>
              <View style={[styles.box, styles.rememberCheckbox]}>
                <Text style={styles.label}>Remember checkbox</Text>
              </View>
              <View style={[styles.box, styles.enterButton]}>
                <Text style={styles.label}>Enter Button</Text>
              </View>
              <Pressable
                style={[styles.box, styles.registerLink]}
                accessibilityRole="link"
                onPress={() => router.push('/registro')}
              >
                <Text style={styles.label}>Register Link</Text>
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
  pageMobile: { flexDirection: 'column' },

  brandSection: {
    flex: 1,
    backgroundColor: '#93C5FD',
    padding: 32,
    gap: 20,
  },
  loginArea: {
    flex: 1,
    backgroundColor: '#C4B5FD',
    padding: 32,
    justifyContent: 'center',
    alignItems: 'center',
  },
  // En móvil, la altura depende del contenido y no del reparto de columnas.
  sectionMobile: { flex: 0, flexBasis: 'auto', width: '100%', padding: 16 },
  loginSection: {
    width: '100%',
    maxWidth: 360,
    backgroundColor: '#F9A8D4',
    padding: 20,
    gap: 12,
  },

  sectionLabel: { fontSize: 20, fontWeight: 'bold', color: '#172033' },
  label: { fontSize: 16, color: '#172033', textAlign: 'center' },
  box: { padding: 12, justifyContent: 'center', alignItems: 'center' },

  logo: { width: 150, minHeight: 60, backgroundColor: '#FDE68A' },
  brandTitle: { minHeight: 100, maxWidth: 340, backgroundColor: '#FDBA74' },
  brandDescription: { minHeight: 80, maxWidth: 340, backgroundColor: '#86EFAC' },
  loginTitle: { minHeight: 50, backgroundColor: '#FDBA74' },
  loginDescription: { minHeight: 45, backgroundColor: '#FDE68A' },
  formInput: { minHeight: 50, backgroundColor: '#67E8F9' },
  passwordInput: { minHeight: 50, backgroundColor: '#86EFAC' },
  rememberCheckbox: { minHeight: 40, backgroundColor: '#BEF264' },
  enterButton: { minHeight: 45, backgroundColor: '#FCA5A5' },
  registerLink: { minHeight: 40, backgroundColor: '#DDD6FE' },
});
