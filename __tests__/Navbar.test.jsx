import { describe, expect, it } from '@jest/globals';
import { render, screen } from '@testing-library/react-native';
import Navbar from '../src/components/Navbar';

describe('Navbar', () => {
  it('muestra el logo en escritorio solo cuando mostrarLogo es true', async () => {
    const { rerender } = await render(<Navbar />);
    expect(screen.queryByLabelText('UnderEsp')).toBeNull();

    await rerender(<Navbar mostrarLogo esMovil={false} actual="Explorar" />);
    expect(screen.getByLabelText('UnderEsp')).toBeTruthy();

    await rerender(<Navbar mostrarLogo esMovil actual="Explorar" />);
    expect(screen.queryByLabelText('UnderEsp')).toBeNull();
  });
});
