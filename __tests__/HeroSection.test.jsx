import { describe, expect, it, jest } from '@jest/globals';
import { fireEvent, render, screen } from '@testing-library/react-native';
import HeroSection from '../src/components/HeroSection';

describe('HeroSection', () => {
  it('renderiza título, descripción, barra de búsqueda y chips de género', async () => {
    const onBusquedaChange = jest.fn();
    const onBuscar = jest.fn();
    const onGeneroChange = jest.fn();

    await render(
      <HeroSection
        busqueda="Ada"
        onBusquedaChange={onBusquedaChange}
        onBuscar={onBuscar}
        genero="Trap"
        onGeneroChange={onGeneroChange}
      />
    );

    expect(screen.getByRole('header')).toHaveTextContent(/Descubre artistas/);
    expect(screen.getByRole('button', { name: 'Trap' }).props.accessibilityState).toEqual({
      selected: true,
    });
    expect(screen.getByRole('button', { name: 'Rap' }).props.accessibilityState).toEqual({
      selected: false,
    });

    await fireEvent.changeText(screen.getByLabelText('Buscar artista'), 'Adan');
    expect(onBusquedaChange).toHaveBeenCalledWith('Adan');

    await fireEvent.press(screen.getByRole('button', { name: 'Buscar' }));
    expect(onBuscar).toHaveBeenCalledTimes(1);

    await fireEvent.press(screen.getByRole('button', { name: 'Reggaetón' }));
    expect(onGeneroChange).toHaveBeenCalledWith('Reggaetón');
  });
});
