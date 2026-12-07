const { calcularEnergiaRestante_mp_guailla_ruby }
    = require('../src/energia_mp_guailla_ruby');

test('calcularEnergiaRestante_mp_guailla_ruby', () => {
    const resultado =
        calcularEnergiaRestante_mp_guailla_ruby(100, 5, 10);
    expect(resultado).toBe(50);
});

test('Calcula el combustible de una ruta urbana', () => {
    const resultado = calcularEnergiaRestante_mp_guailla_ruby(100, 3, 15);
    expect(resultado).toBe(55);
});

test('Calcula el combustible de una ruta de reconocimiento', () => {
    const resultado = calcularEnergiaRestante_mp_guailla_ruby(80, 2, 10);
    expect(resultado).toBe(60);
});
