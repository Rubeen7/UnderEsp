import { describe, expect, it, jest } from '@jest/globals';
import { fireEvent, render, screen } from '@testing-library/react-native';
import DiscoverSection from '../src/components/DiscoverSection';

const artistasEjemplo = [
  {
    id: 'flako-nko',
    nombre: 'Flako NKO',
    ciudad: 'Cuatro Caminos',
    genero: 'Trap',
    imagen: 'https://ejemplo.test/flako.jpg',
  },
  {
    id: 'sharapova',
    nombre: 'Sharapova',
    ciudad: 'Murcia',
    genero: 'Reggaetón',
    imagen: null,
  },
  {
    id: 'verdu-sz',
    nombre: 'Verdu SZ',
    ciudad: 'Madrid',
    genero: 'Rap',
    imagen: 'https://ejemplo.test/verdu.jpg',
  },
];

describe('DiscoverSection', () => {
  it('renderiza la lista de artistas y propaga onVerTodos', async () => {
    const onVerTodos = jest.fn();
    await render(
      <DiscoverSection
        artistas={artistasEjemplo}
        titulo="Descubrimientos de esta semana"
        onVerTodos={onVerTodos}
        onLimpiar={undefined}
      />
    );
    expect(screen.getByRole('header', { name: 'Descubrimientos de esta semana' })).toBeTruthy();
    expect(screen.getByText('Flako NKO')).toBeTruthy();
    expect(screen.getByText('Sharapova')).toBeTruthy();
    expect(screen.getByText('Verdu SZ')).toBeTruthy();

    await fireEvent.press(screen.getByRole('button', { name: 'Ver todos' }));
    expect(onVerTodos).toHaveBeenCalledTimes(1);
  });

  it('muestra estado vacío y ejecuta onLimpiar cuando no hay artistas', async () => {
    const onLimpiar = jest.fn();
    await render(
      <DiscoverSection artistas={[]} esMovil onVerTodos={undefined} onLimpiar={onLimpiar} />
    );
    expect(screen.getByText('No hay artistas con ese nombre y género.')).toBeTruthy();
    await fireEvent.press(screen.getByRole('button', { name: 'Limpiar filtros' }));
    expect(onLimpiar).toHaveBeenCalledTimes(1);
  });
});
