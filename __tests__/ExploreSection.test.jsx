import { beforeEach, describe, expect, it, jest } from '@jest/globals';
import { fireEvent, render, screen, waitFor } from '@testing-library/react-native';
import ExploreSection from '../src/components/ExploreSection';
import { obtenerArtistas } from '../src/services/artistas';

jest.mock('../src/services/artistas', () => ({
  obtenerArtistas: jest.fn(),
}));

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

describe('ExploreSection', () => {
  beforeEach(() => {
    jest.mocked(obtenerArtistas).mockReset();
  });

  it('muestra estado de carga y luego renderiza los artistas cargados', async () => {
    /** @type {(valor: any) => void} */
    let resolverArtistas = () => {};
    jest.mocked(obtenerArtistas).mockImplementationOnce(
      () =>
        new Promise((resolve) => {
          resolverArtistas = resolve;
        })
    );
    await render(<ExploreSection />);

    expect(screen.getByText('Cargando los artistas…')).toBeTruthy();

    resolverArtistas(artistasEjemplo);

    await waitFor(() => {
      expect(screen.getByText('Flako NKO')).toBeTruthy();
    });
    expect(screen.getByText('3 artistas')).toBeTruthy();
  });

  it('filtra por género y por búsqueda normalizada y permite limpiar filtros', async () => {
    jest.mocked(obtenerArtistas).mockResolvedValueOnce(artistasEjemplo);
    await render(<ExploreSection />);

    await waitFor(() => {
      expect(screen.getByText('3 artistas')).toBeTruthy();
    });

    await fireEvent.press(screen.getByRole('button', { name: 'Trap' }));
    expect(screen.getByText('1 artista')).toBeTruthy();
    expect(screen.getByText('Flako NKO')).toBeTruthy();
    expect(screen.queryByText('Sharapova')).toBeNull();

    await fireEvent.changeText(screen.getByLabelText('Buscar artista'), 'inexistente');
    expect(screen.getByText('No encontramos artistas')).toBeTruthy();
    expect(screen.getByText('0 artistas')).toBeTruthy();

    await fireEvent.press(screen.getByRole('button', { name: 'Limpiar filtros' }));
    expect(screen.getByText('3 artistas')).toBeTruthy();
  });

  it('muestra error si falla la carga y reintenta al pulsar Reintentar', async () => {
    jest
      .mocked(obtenerArtistas)
      .mockRejectedValueOnce(new Error('Sin conexión'))
      .mockResolvedValueOnce(artistasEjemplo);

    await render(<ExploreSection />);

    await waitFor(() => {
      expect(screen.getByRole('button', { name: 'Reintentar' })).toBeTruthy();
    });

    await fireEvent.press(screen.getByRole('button', { name: 'Reintentar' }));

    await waitFor(() => {
      expect(screen.getByText('Flako NKO')).toBeTruthy();
    });
    expect(obtenerArtistas).toHaveBeenCalledTimes(2);
  });
});
