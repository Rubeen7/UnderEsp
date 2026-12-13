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
import LoginForm from '../components/LoginForm';
import { colors } from '../lib/theme';

export default function Login() {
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
            <AuthBrand esMovil={esMovil} />
            <View style={[styles.loginArea, esMovil && styles.loginAreaMobile]}>
              <LoginForm />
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
  loginArea: { flex: 1, padding: 40, justifyContent: 'center', alignItems: 'center' },
  loginAreaMobile: {
    flex: 0,
    flexBasis: 'auto',
    flexShrink: 0,
    width: '100%',
    paddingHorizontal: 20,
    paddingTop: 28,
    paddingBottom: 40,
  },
});
