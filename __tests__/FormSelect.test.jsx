import { describe, expect, it, jest } from '@jest/globals';
import { fireEvent, render, screen } from '@testing-library/react-native';
import FormSelect from '../src/components/FormSelect';

describe('FormSelect', () => {
  it('abre el modal, selecciona una opción y lo cierra', async () => {
    const onChange = jest.fn();
    await render(
      <FormSelect
        label="Género favorito"
        value=""
        options={['Trap', 'Rap', 'Reggaetón']}
        onChange={onChange}
      />
    );

    const trigger = screen.getByRole('button', {
      name: 'Género favorito: Selecciona una opción',
    });
    expect(trigger.props.accessibilityState).toMatchObject({ expanded: false });

    await fireEvent.press(trigger);
    expect(screen.getByRole('header', { name: 'Género favorito' })).toBeTruthy();

    await fireEvent.press(screen.getByRole('button', { name: 'Rap' }));
    expect(onChange).toHaveBeenCalledWith('Rap');
    expect(screen.queryByRole('header', { name: 'Género favorito' })).toBeNull();
  });

  it('no abre opciones cuando está deshabilitado', async () => {
    await render(
      <FormSelect
        label="Provincia"
        value=""
        options={['Madrid']}
        onChange={jest.fn()}
        disabled
      />
    );

    const trigger = screen.getByRole('button', { name: 'Provincia: Selecciona una opción' });
    expect(trigger.props.accessibilityState).toMatchObject({ disabled: true });
    await fireEvent.press(trigger);
    expect(screen.queryByRole('header', { name: 'Provincia' })).toBeNull();
  });
});
