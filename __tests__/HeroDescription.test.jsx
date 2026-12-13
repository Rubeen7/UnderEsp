import { describe, expect, it } from '@jest/globals';
import { render, screen } from '@testing-library/react-native';
import HeroDescription from '../src/components/HeroDescription';

describe('HeroDescription', () => {
  it('muestra la descripción por defecto y permite sobrescribirla', async () => {
    const { rerender } = await render(<HeroDescription />);
    expect(
      screen.getByText('Encuentra nuevas voces del trap, rap y reggaetón de la escena española.')
    ).toBeTruthy();

    await rerender(<HeroDescription texto="Descripción personalizada" />);
    expect(screen.getByText('Descripción personalizada')).toBeTruthy();
  });
});
