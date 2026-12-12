const {
    generarCodigoMision_mp_guailla_ruby,
    transferirEnergia_mp_guailla_ruby
} = require('../../../src/matchers/07_string/codigos_mp_guailla_ruby');

describe('Prueba generar codigo de ruta', () => {
    test('El codigo comienza con TRANS', () => {
        const resultado = generarCodigoMision_mp_guailla_ruby('Alta', 25);
        expect(resultado).toMatch(/^TRANS/);
    });
});

describe('Transferencia de combustible', () => {
    test('Transfiere combustible correctamente', () => {
        const resultado = transferirEnergia_mp_guailla_ruby(80, 40, 20);
        expect(resultado).toEqual({
            combustibleOrigen: 60,
            combustibleDestino: 60
        });
    });

    test('Rechaza una transferencia de cero unidades', () => {
        expect(() => {
            transferirEnergia_mp_guailla_ruby(20, 40, -30);
        }).toThrow("La cantidad debe ser mayor que cero");
    });

    test('Rechaza una transferencia de combustible insuficiente', () => {
        expect(() => {
            transferirEnergia_mp_guailla_ruby(20, 40, 30);
        }).toThrow("Combustible insuficiente");
    });

    test('Impide superar la capacidad maxima', () => {
        expect(() => {
            transferirEnergia_mp_guailla_ruby(80, 90, 20);
        }).toThrow("Capacidad maxima superada");
    });

    test('Comprueba el tipo de excepcion', () => {
        expect(() => {
            transferirEnergia_mp_guailla_ruby(80, 90, 20);
        }).toThrow(Error);
    });
});
