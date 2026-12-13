import { describe, expect, it, jest } from '@jest/globals';
import { fireEvent, render, screen } from '@testing-library/react-native';
import EstadoCarga from '../src/components/EstadoCarga';

describe('EstadoCarga', () => {
  it('muestra indicador y mensaje de carga cuando cargando es true', async () => {
    await render(<EstadoCarga cargando onReintentar={jest.fn()} recurso="los artistas" />);
    expect(screen.getByText('Cargando los artistas…')).toBeTruthy();
    expect(screen.queryByRole('button', { name: 'Reintentar' })).toBeNull();
  });

  it('muestra mensaje de error y ejecuta onReintentar al pulsar el botón', async () => {
    const onReintentar = jest.fn();
    await render(<EstadoCarga cargando={false} onReintentar={onReintentar} />);
    expect(
      screen.getByText(
        'No se han podido cargar los datos. Comprueba tu conexión e inténtalo de nuevo.'
      )
    ).toBeTruthy();
    await fireEvent.press(screen.getByRole('button', { name: 'Reintentar' }));
    expect(onReintentar).toHaveBeenCalledTimes(1);
  });
});
