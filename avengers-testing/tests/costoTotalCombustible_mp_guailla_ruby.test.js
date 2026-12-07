const { costoTotalCombustible_mp_guailla_ruby }
    = require('../src/costoTotalCombustible_mp_guailla_ruby');

test('costoTotalCombustible_mp_guailla_ruby bus urbano', () => {
    const resultado = costoTotalCombustible_mp_guailla_ruby(100, 5, 0.15);
    expect(resultado).toBe(575);
});

test('costoTotalCombustible_mp_guailla_ruby bus interprovincial', () => {
    const resultado = costoTotalCombustible_mp_guailla_ruby(200, 2, 0.15);
    expect(resultado).toBe(460);
});
