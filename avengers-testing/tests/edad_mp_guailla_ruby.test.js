const { calcularEdad_mp_guailla_ruby }
    = require('../src/edad_mp_guailla_ruby');

test('Calcular antigüedad de la unidad', () => {
    const resultado = calcularEdad_mp_guailla_ruby(2026, 2015);
    expect(resultado).toBe(11);
});
