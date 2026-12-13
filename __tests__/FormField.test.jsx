import { describe, expect, it, jest } from '@jest/globals';
import { fireEvent, render, screen } from '@testing-library/react-native';
import FormField from '../src/components/FormField';

describe('FormField', () => {
  it('propaga cambios de texto y alterna visibilidad en campos de contraseña', async () => {
    const onChangeText = jest.fn();
    await render(
      <FormField
        label="Contraseña"
        value="secreto123"
        onChangeText={onChangeText}
        placeholder="••••••••"
        password
      />
    );

    const input = screen.getByLabelText('Contraseña');
    expect(input.props.secureTextEntry).toBe(true);

    await fireEvent.changeText(input, 'nueva1234');
    expect(onChangeText).toHaveBeenCalledWith('nueva1234');

    await fireEvent.press(screen.getByRole('button', { name: 'Mostrar contraseña' }));
    expect(screen.getByLabelText('Contraseña').props.secureTextEntry).toBe(false);
    expect(screen.getByRole('button', { name: 'Ocultar contraseña' })).toBeTruthy();
  });

  it('muestra el icono de calendario cuando date es true', async () => {
    await render(
      <FormField label="Fecha de nacimiento" value="" onChangeText={jest.fn()} date />
    );
    expect(screen.getByTestId('feather-icon-calendar')).toBeTruthy();
  });
});
