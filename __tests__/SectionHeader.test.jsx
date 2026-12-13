import { describe, expect, it, jest } from '@jest/globals';
import { fireEvent, render, screen } from '@testing-library/react-native';
import SectionHeader from '../src/components/SectionHeader';

describe('SectionHeader', () => {
  it('muestra el título por defecto sin botón si no hay onVerTodos', async () => {
    await render(<SectionHeader />);
    expect(screen.getByRole('header', { name: 'Descubrimientos' })).toBeTruthy();
    expect(screen.queryByRole('button', { name: 'Ver todos' })).toBeNull();
  });

  it('muestra el botón "Ver todos" y dispara onVerTodos al pulsarlo', async () => {
    const onVerTodos = jest.fn();
    await render(<SectionHeader texto="Destacados" onVerTodos={onVerTodos} />);
    expect(screen.getByRole('header', { name: 'Destacados' })).toBeTruthy();
    await fireEvent.press(screen.getByRole('button', { name: 'Ver todos' }));
    expect(onVerTodos).toHaveBeenCalledTimes(1);
  });
});
