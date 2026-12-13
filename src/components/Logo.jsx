import { View } from 'react-native';
import { Image } from 'expo-image';

export default function Logo({ ancho = 140, transparente = false }) {
  const escala = ancho / 160;
  return (
    <View style={{ width: ancho, height: 56 * escala, overflow: 'hidden', borderRadius: 4 }}>
      {/* Se oculta el margen vacío del archivo al mostrarlo, sin cambiar el dibujo. */}
      <Image
        source={
          transparente
            ? require('../../assets/underesp-logo-transparent.svg')
            : require('../../assets/underesp-logo.svg')
        }
        accessibilityLabel="UnderEsp"
        contentFit="contain"
        style={{
          width: 220 * escala,
          height: 120 * escala,
          position: 'absolute',
          left: -32 * escala,
          top: -32 * escala,
        }}
      />
    </View>
  );
}
