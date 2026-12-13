import { describe, expect, it } from '@jest/globals';
import { fireEvent, render, screen } from '@testing-library/react-native';
import { router } from 'expo-router';
import AuthBrand from '../src/components/AuthBrand';

describe('AuthBrand', () => {
  it('muestra textos de login por defecto y textos de registro cuando registro es true', async () => {
    const { rerender } = await render(<AuthBrand />);
    expect(screen.getByText('Tu puerta de entrada a la escena underground española.')).toBeTruthy();

    await fireEvent.press(screen.getByRole('button', { name: 'Ir a Inicio' }));
    expect(router.replace).toHaveBeenCalledWith('/');

    await rerender(<AuthBrand registro esMovil />);
    expect(
      screen.getByText('Crea tu perfil y deja de escuchar lo mismo que todo el mundo.')
    ).toBeTruthy();
  });
});
