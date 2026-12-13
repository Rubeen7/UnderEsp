import { describe, expect, it } from '@jest/globals';
import { fireEvent, render, screen } from '@testing-library/react-native';
import { router } from 'expo-router';
import Header from '../src/components/Header';

describe('Header', () => {
  it('renderiza el logo y navega al inicio al pulsarlo', async () => {
    await render(<Header />);
    expect(screen.getByLabelText('UnderEsp')).toBeTruthy();
    await fireEvent.press(screen.getByRole('button', { name: 'Ir a Inicio' }));
    expect(router.replace).toHaveBeenCalledWith('/');
  });
});
