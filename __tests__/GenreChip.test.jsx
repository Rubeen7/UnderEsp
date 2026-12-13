import { describe, expect, it, jest } from '@jest/globals';
import { fireEvent, render, screen } from '@testing-library/react-native';
import GenreChip from '../src/components/GenreChip';

describe('GenreChip', () => {
  it('usa "Todos" por defecto, refleja el estado seleccionado y responde a onPress', async () => {
    const onPress = jest.fn();
    const { rerender } = await render(<GenreChip onPress={onPress} />);
    const chip = screen.getByRole('button', { name: 'Todos' });
    expect(chip.props.accessibilityState).toEqual({ selected: false });

    await fireEvent.press(chip);
    expect(onPress).toHaveBeenCalledTimes(1);

    await rerender(<GenreChip texto="Trap" seleccionado onPress={onPress} />);
    const selectedChip = screen.getByRole('button', { name: 'Trap' });
    expect(selectedChip.props.accessibilityState).toEqual({ selected: true });
  });
});
