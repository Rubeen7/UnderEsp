import {
  View,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  useWindowDimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AuthBrand from '../components/AuthBrand';
import RegisterForm from '../components/RegisterForm';
import { colors } from '../lib/theme';

export default function Registro() {
  const { width } = useWindowDimensions();
  const esMovil = width < 768;

  return (
    <SafeAreaView style={styles.screen}>
      <KeyboardAvoidingView
        style={styles.keyboard}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        enabled={Platform.OS !== 'web'}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
        >
          <View style={[styles.page, esMovil && styles.pageMobile]}>
            <AuthBrand esMovil={esMovil} registro />
            <View
              style={[
                styles.registerArea,
                width < 900 && styles.registerAreaCompact,
                esMovil && styles.registerAreaMobile,
              ]}
            >
              <RegisterForm esMovil={width < 900} />
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  keyboard: { flex: 1 },
  scrollContent: { flexGrow: 1 },
  page: { flexGrow: 1, flexDirection: 'row' },
  pageMobile: { flexDirection: 'column' },
  registerArea: {
    flex: 1,
    paddingHorizontal: 64,
    paddingVertical: 36,
    justifyContent: 'center',
    alignItems: 'center',
  },
  registerAreaCompact: { paddingHorizontal: 40 },
  registerAreaMobile: {
    flex: 0,
    flexBasis: 'auto',
    flexShrink: 0,
    width: '100%',
    paddingHorizontal: 20,
    paddingTop: 28,
    paddingBottom: 40,
  },
});
