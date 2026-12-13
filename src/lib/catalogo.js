export const generos = ['Trap', 'Rap', 'Reggaetón'];

export function normalizarNombre(texto) {
  return texto
    .trim()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();
}
