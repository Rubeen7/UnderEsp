import { describe, expect, it, jest } from '@jest/globals';
import { fireEvent, render, screen } from '@testing-library/react-native';
import Item from '../src/components/Item';

describe('Item', () => {
  it('renderiza icono y texto por defecto y dispara onPress', async () => {
    const onPress = jest.fn();
    await render(<Item onPress={onPress} />);
    const boton = screen.getByRole('button', { name: 'Inicio' });
    expect(boton.props.accessibilityState).toEqual({ selected: false });
    expect(screen.getByTestId('feather-icon-home')).toBeTruthy();

    await fireEvent.press(boton);
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('marca el estado activo y renderiza icono personalizado en móvil', async () => {
    await render(<Item texto="Explorar" icono="search" esMovil activo onPress={jest.fn()} />);
    const boton = screen.getByRole('button', { name: 'Explorar' });
    expect(boton.props.accessibilityState).toEqual({ selected: true });
    expect(screen.getByTestId('feather-icon-search')).toBeTruthy();
  });
});
