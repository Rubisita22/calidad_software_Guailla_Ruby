const {
    calcularPoderMjolnir_mp_guailla_ruby,
    calcularProduccionEnergetica_mp_guailla_ruby,
    procesarLecturaEnergetica_mp_guailla_ruby
} = require('../../../src/matchers/04_numericos/calcularPoderMjolnir_mp_guailla_ruby');

describe('Prueba de pasajeros transportados', () => {

    test('Prueba mayor o igual que', () => {
        const resultado = calcularPoderMjolnir_mp_guailla_ruby(
            100, 4, true);
        expect(resultado).toBeGreaterThanOrEqual(200);
        expect(resultado).toBeLessThanOrEqual(200);
    });

    test('Prueba menor que', () => {
        const resultado = calcularPoderMjolnir_mp_guailla_ruby(
            20, 4, true);
        expect(resultado).toBeGreaterThan(100);
        expect(resultado).toBeLessThan(1000);
    });
});

describe('Produccion energetica', () => {

    test('Cercano', () => {
        const resultado = calcularProduccionEnergetica_mp_guailla_ruby(
            0.1, 0.2, 0.4);
        expect(resultado).toBeCloseTo(0.7, 5);
    });
});

describe('Procesar lectura energetica', () => {

    test('Recibir numero', () => {
        const resultado = procesarLecturaEnergetica_mp_guailla_ruby(
            "20.5");
        expect(resultado).toBe(20.5);
    });

    test('Recibir NaN', () => {
        const resultado = procesarLecturaEnergetica_mp_guailla_ruby(
            "ERROR_SENSOR");
        expect(resultado).toBeNaN();
    });
});
