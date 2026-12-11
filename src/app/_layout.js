import { View } from 'react-native';
import { Slot } from 'expo-router';
import { useFonts } from 'expo-font';
import { StatusBar } from 'expo-status-bar';
import Feather from '@expo/vector-icons/Feather';
import { colors } from '../lib/theme';

export default function Layout() {
  const [fuentesCargadas, error] = useFonts({
    Inter: require('../../assets/fonts/Inter-Regular.ttf'),
    InterBold: require('../../assets/fonts/Inter-Bold.ttf'),
    ...Feather.font,
  });

  if (!fuentesCargadas && !error) {
    return <View style={{ flex: 1, backgroundColor: colors.background }} />;
  }

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <StatusBar style="light" />
      <Slot />
    </View>
  );
}
