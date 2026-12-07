const { recargarEnergia_mp_guailla_ruby } = require('../src/recargarEnergia_mp_guailla_ruby');

test('Recargar saldo de tarjeta 1', () => {
    const resultado = recargarEnergia_mp_guailla_ruby(50, 25);
    expect(resultado).toBe(75);
});

test('Recargar saldo de tarjeta 2', () => {
    const resultado = recargarEnergia_mp_guailla_ruby(40, 20);
    expect(resultado).toBe(60);
});
