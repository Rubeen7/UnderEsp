import { describe, expect, it } from '@jest/globals';
import { fireEvent, render, screen } from '@testing-library/react-native';
import { router } from 'expo-router';
import LoginForm from '../src/components/LoginForm';

describe('LoginForm', () => {
  it('valida campos vacíos, muestra aviso provisional al enviar y navega al registro', async () => {
    await render(<LoginForm />);

    await fireEvent.press(screen.getByRole('button', { name: 'Entrar' }));
    expect(screen.getByRole('alert')).toHaveTextContent('Introduce tu correo o nombre de usuario.');

    await fireEvent.changeText(screen.getByLabelText('Correo o usuario'), 'ruben@test.es');
    await fireEvent.press(screen.getByRole('button', { name: 'Entrar' }));
    expect(screen.getByRole('alert')).toHaveTextContent('Introduce tu contraseña.');

    await fireEvent.changeText(screen.getByLabelText('Contraseña'), '12345678');
    await fireEvent.press(screen.getByRole('button', { name: 'Entrar' }));
    expect(screen.getByRole('alert')).toHaveTextContent(
      'El inicio de sesión estará disponible próximamente.'
    );

    await fireEvent.press(screen.getByRole('button', { name: '¿Has olvidado la contraseña?' }));
    expect(screen.getByRole('alert')).toHaveTextContent(
      'La recuperación de contraseña estará disponible próximamente.'
    );

    await fireEvent.press(screen.getByRole('link', { name: 'Regístrate' }));
    expect(router.push).toHaveBeenCalledWith('/registro');
  });
});
