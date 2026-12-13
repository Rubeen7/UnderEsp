import { describe, expect, it } from '@jest/globals';
import { render, screen } from '@testing-library/react-native';
import ForYouSection from '../src/components/ForYouSection';

describe('ForYouSection', () => {
  it('muestra la cabecera y el contenido informativo de recomendaciones', async () => {
    await render(<ForYouSection />);
    expect(screen.getByRole('header', { name: 'Para ti' })).toBeTruthy();
    expect(screen.getByText('Recomendaciones según tus gustos')).toBeTruthy();
    expect(screen.getByText('Trap · Rap · Reggaetón español')).toBeTruthy();
  });
});
