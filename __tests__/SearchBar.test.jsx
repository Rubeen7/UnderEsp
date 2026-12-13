import { describe, expect, it, jest } from '@jest/globals';
import { fireEvent, render, screen } from '@testing-library/react-native';
import SearchBar from '../src/components/SearchBar';

describe('SearchBar', () => {
  it('muestra placeholder por defecto, propaga onChangeText y ejecuta onBuscar', async () => {
    const onChangeText = jest.fn();
    const onBuscar = jest.fn();
    await render(<SearchBar value="Flako" onChangeText={onChangeText} onBuscar={onBuscar} />);

    const input = screen.getByLabelText('Buscar artista');
    expect(input.props.placeholder).toBe('Busca un artista...');
    expect(input.props.value).toBe('Flako');

    await fireEvent.changeText(input, 'Vampi');
    expect(onChangeText).toHaveBeenCalledWith('Vampi');

    await fireEvent(input, 'submitEditing');
    expect(onBuscar).toHaveBeenCalledTimes(1);

    await fireEvent.press(screen.getByRole('button', { name: 'Buscar' }));
    expect(onBuscar).toHaveBeenCalledTimes(2);
  });

  it('oculta el botón "Buscar" en modo compacto', async () => {
    await render(
      <SearchBar compacto placeholder="Filtrar..." value="" onChangeText={jest.fn()} />
    );
    expect(screen.getByPlaceholderText('Filtrar...')).toBeTruthy();
    expect(screen.queryByRole('button', { name: 'Buscar' })).toBeNull();
  });
});
