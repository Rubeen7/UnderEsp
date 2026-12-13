import { describe, expect, it } from '@jest/globals';
import { render, screen } from '@testing-library/react-native';
import HeroTitle from '../src/components/HeroTitle';

describe('HeroTitle', () => {
  it('renderiza los textos por defecto', async () => {
    await render(<HeroTitle />);
    const heading = screen.getByRole('header');
    expect(heading).toHaveTextContent(/Descubre artistas/);
    expect(heading).toHaveTextContent(/antes de que peguen/);
  });

  it('permite personalizar el texto principal y el destacado', async () => {
    await render(<HeroTitle texto="Explora la escena" destacado="en directo" esMovil />);
    const heading = screen.getByRole('header');
    expect(heading).toHaveTextContent(/Explora la escena/);
    expect(heading).toHaveTextContent(/en directo/);
  });
});
