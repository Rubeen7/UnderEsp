import { describe, expect, it } from '@jest/globals';
import { fireEvent, render, screen } from '@testing-library/react-native';
import { router } from 'expo-router';
import NavItems from '../src/components/NavItems';

describe('NavItems', () => {
  it('renderiza las 4 opciones, marca "Inicio" por defecto y navega al pulsarlas', async () => {
    await render(<NavItems />);
    expect(screen.getByRole('button', { name: 'Inicio' }).props.accessibilityState).toEqual({
      selected: true,
    });
    expect(screen.getByRole('button', { name: 'Explorar' }).props.accessibilityState).toEqual({
      selected: false,
    });

    await fireEvent.press(screen.getByRole('button', { name: 'Explorar' }));
    expect(router.push).toHaveBeenCalledWith('/explorar');

    await fireEvent.press(screen.getByRole('button', { name: 'Favoritos' }));
    expect(router.push).toHaveBeenCalledWith('/favoritos');

    await fireEvent.press(screen.getByRole('button', { name: 'Perfil' }));
    expect(router.push).toHaveBeenCalledWith('/about');
  });

  it('marca como activa la sección indicada', async () => {
    await render(<NavItems esMovil actual="Explorar" />);
    expect(screen.getByRole('button', { name: 'Explorar' }).props.accessibilityState).toEqual({
      selected: true,
    });
    expect(screen.getByRole('button', { name: 'Inicio' }).props.accessibilityState).toEqual({
      selected: false,
    });
  });
});
