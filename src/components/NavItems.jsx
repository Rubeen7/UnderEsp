import { View } from 'react-native';
import { router } from 'expo-router';
import Item from './Item';

const opciones = [
  { texto: 'Inicio', icono: 'home', ruta: '/' },
  { texto: 'Explorar', icono: 'search', ruta: '/explorar' },
  { texto: 'Favoritos', icono: 'heart', ruta: '/favoritos' },
  { texto: 'Perfil', icono: 'user', ruta: '/about' },
];

/** Las cuatro opciones se muestran en móvil y escritorio. actual indica la pantalla activa. */
export default function NavItems({ esMovil = false, actual = 'Inicio' }) {
  return (
    <View style={{ flexDirection: esMovil ? 'row' : 'column', gap: esMovil ? 0 : 6 }}>
      {opciones.map((opcion) => (
        <Item
          key={opcion.texto}
          texto={opcion.texto}
          icono={opcion.icono}
          esMovil={esMovil}
          activo={actual === opcion.texto}
          onPress={() => router.push(opcion.ruta)}
        />
      ))}
    </View>
  );
}
