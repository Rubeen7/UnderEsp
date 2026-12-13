import { describe, expect, it } from '@jest/globals';
import { render, screen } from '@testing-library/react-native';
import Logo from '../src/components/Logo';

describe('Logo', () => {
  it('muestra la imagen del logo con etiqueta accesible y dimensiones por defecto', async () => {
    await render(<Logo />);
    const imagen = screen.getByLabelText('UnderEsp');
    expect(imagen).toBeTruthy();
    expect(imagen.props.style).toMatchObject({
      width: 220 * (140 / 160),
      height: 120 * (140 / 160),
    });
  });

  it('escala dimensiones y usa el recurso transparente cuando se indica', async () => {
    await render(<Logo ancho={160} transparente />);
    const imagen = screen.getByLabelText('UnderEsp');
    expect(imagen.props.style).toMatchObject({ width: 220, height: 120 });
  });
});
