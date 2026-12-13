import { describe, expect, it } from '@jest/globals';
import { fireEvent, render, screen } from '@testing-library/react-native';
import { router } from 'expo-router';
import ArtistCard from '../src/components/ArtistCard';

describe('ArtistCard', () => {
  it('usa valores por defecto y muestra iniciales cuando no hay imagen', async () => {
    await render(<ArtistCard />);
    expect(screen.getByLabelText('Foto pendiente de Artista')).toBeTruthy();
    expect(screen.getByText('A')).toBeTruthy();
    expect(screen.getByText('Foto próximamente')).toBeTruthy();
    expect(screen.getByText('Artista')).toBeTruthy();
  });

  it('muestra foto y metadatos compactos en modo inicio', async () => {
    await render(
      <ArtistCard
        id="flako-nko"
        nombre="Flako NKO"
        ciudad="Cuatro Caminos"
        genero="Trap"
        imagen="https://ejemplo.test/flako.jpg"
        posicionImagen={{ top: '20%', left: '50%' }}
      />
    );
    const foto = screen.getByLabelText('Foto de Flako NKO');
    expect(foto.props['data-source']).toBe('https://ejemplo.test/flako.jpg');
    expect(screen.getByText('Flako NKO')).toBeTruthy();
    expect(screen.getByText('Cuatro Caminos · Trap')).toBeTruthy();
    expect(screen.queryByRole('link', { name: 'Ver perfil de Flako NKO' })).toBeNull();
  });

  it('muestra insignia de género y enlace al perfil en modo explorar', async () => {
    await render(
      <ArtistCard
        id="sharapova"
        nombre="Sharapova"
        ciudad="Murcia"
        genero="Reggaetón"
        imagen={null}
        explorar
      />
    );
    expect(screen.getByText('Murcia')).toBeTruthy();
    expect(screen.getByText('Reggaetón')).toBeTruthy();
    const enlace = screen.getByRole('link', { name: 'Ver perfil de Sharapova' });
    await fireEvent.press(enlace);
    expect(router.push).toHaveBeenCalledWith({
      pathname: '/artista/[id]',
      params: { id: 'sharapova' },
    });
  });
});
