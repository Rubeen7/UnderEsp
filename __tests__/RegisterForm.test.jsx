import { beforeEach, describe, expect, it, jest } from '@jest/globals';
import { fireEvent, render, screen, waitFor } from '@testing-library/react-native';
import { router } from 'expo-router';
import RegisterForm from '../src/components/RegisterForm';
import { obtenerUbicaciones } from '../src/services/ubicaciones';

jest.mock('../src/services/ubicaciones', () => ({
  obtenerUbicaciones: jest.fn(),
}));

const ubicacionesEjemplo = {
  'Comunidad de Madrid': ['Madrid'],
  Andalucía: ['Granada', 'Sevilla'],
};

describe('RegisterForm', () => {
  beforeEach(() => {
    jest.mocked(obtenerUbicaciones).mockReset();
  });

  it('carga ubicaciones, valida los campos y permite completar el formulario', async () => {
    /** @type {(valor: any) => void} */
    let resolverUbicaciones = () => {};
    jest.mocked(obtenerUbicaciones).mockImplementationOnce(
      () =>
        new Promise((resolve) => {
          resolverUbicaciones = resolve;
        })
    );
    await render(<RegisterForm />);

    expect(screen.getByText('Cargando las ubicaciones…')).toBeTruthy();
    expect(screen.getByRole('button', { name: 'Crear cuenta' }).props.accessibilityState).toEqual({
      disabled: true,
    });

    resolverUbicaciones(ubicacionesEjemplo);

    await waitFor(() => {
      expect(screen.getByRole('button', { name: 'Crear cuenta' }).props.accessibilityState).toEqual(
        { disabled: false }
      );
    });

    await fireEvent.press(screen.getByRole('button', { name: 'Crear cuenta' }));
    expect(screen.getByRole('alert')).toHaveTextContent('Introduce un nombre de usuario.');

    await fireEvent.changeText(screen.getByLabelText('Nombre de usuario'), 'ruben20');
    await fireEvent.changeText(screen.getByLabelText('Correo electrónico'), 'ruben@ejemplo.es');
    await fireEvent.changeText(screen.getByLabelText('Contraseña'), 'clave1234');
    await fireEvent.changeText(screen.getByLabelText('Confirmar contraseña'), 'clave1234');
    await fireEvent.changeText(screen.getByLabelText('Fecha de nacimiento'), '15062000');
    expect(screen.getByLabelText('Fecha de nacimiento').props.value).toBe('15/06/2000');

    await fireEvent.press(
      screen.getByRole('button', { name: 'Género favorito: Selecciona una opción' })
    );
    await fireEvent.press(screen.getByRole('button', { name: 'Trap' }));

    await fireEvent.press(
      screen.getByRole('button', { name: 'Comunidad autónoma: Selecciona tu comunidad' })
    );
    await fireEvent.press(screen.getByRole('button', { name: 'Andalucía' }));

    await fireEvent.press(
      screen.getByRole('button', { name: 'Provincia: Selecciona tu provincia' })
    );
    await fireEvent.press(screen.getByRole('button', { name: 'Granada' }));

    await fireEvent.press(
      screen.getByRole('button', { name: 'Comunidad autónoma: Andalucía' })
    );
    await fireEvent.press(screen.getByRole('button', { name: 'Comunidad de Madrid' }));
    expect(
      screen.getByRole('button', { name: 'Provincia: Selecciona tu provincia' })
    ).toBeTruthy();

    await fireEvent.press(
      screen.getByRole('button', { name: 'Provincia: Selecciona tu provincia' })
    );
    await fireEvent.press(screen.getByRole('button', { name: 'Madrid' }));

    await fireEvent.press(
      screen.getByRole('checkbox', { name: 'Acepto los términos y condiciones' })
    );

    await fireEvent.press(screen.getByRole('button', { name: 'Crear cuenta' }));
    expect(screen.getByRole('alert')).toHaveTextContent(
      'El registro estará disponible próximamente. Todavía no se ha creado ninguna cuenta.'
    );

    await fireEvent.press(screen.getByRole('link', { name: 'Inicia sesión' }));
    expect(router.replace).toHaveBeenCalledWith('/about');
  });

  it('muestra error si falla obtenerUbicaciones y permite reintentar', async () => {
    jest
      .mocked(obtenerUbicaciones)
      .mockRejectedValueOnce(new Error('Fallo de red'))
      .mockResolvedValueOnce(ubicacionesEjemplo);

    await render(<RegisterForm esMovil />);

    await waitFor(() => {
      expect(screen.getByRole('button', { name: 'Reintentar' })).toBeTruthy();
    });

    await fireEvent.press(screen.getByRole('button', { name: 'Reintentar' }));

    await waitFor(() => {
      expect(screen.getByRole('button', { name: 'Crear cuenta' }).props.accessibilityState).toEqual(
        { disabled: false }
      );
    });
  });
});
