import { describe, expect, it, jest } from '@jest/globals';
import { fireEvent, render, screen } from '@testing-library/react-native';
import FormCheckbox from '../src/components/FormCheckbox';

describe('FormCheckbox', () => {
  it('refleja el estado marcado y emite el valor contrario al pulsar', async () => {
    const onChange = jest.fn();
    const { rerender } = await render(
      <FormCheckbox label="Acepto términos" checked={false} onChange={onChange} />
    );

    const checkbox = screen.getByRole('checkbox', { name: 'Acepto términos' });
    expect(checkbox.props.accessibilityState).toEqual({ checked: false });
    expect(screen.queryByTestId('feather-icon-check')).toBeNull();

    await fireEvent.press(checkbox);
    expect(onChange).toHaveBeenCalledWith(true);

    await rerender(
      <FormCheckbox label="Acepto términos" checked onChange={onChange} compacto />
    );
    expect(
      screen.getByRole('checkbox', { name: 'Acepto términos' }).props.accessibilityState
    ).toEqual({ checked: true });
    expect(screen.getByTestId('feather-icon-check')).toBeTruthy();
  });
});
