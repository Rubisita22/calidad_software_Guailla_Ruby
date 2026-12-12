const { generarFichaArmadura_mp_guailla_ruby } =
    require('../../../src/matchers/06_objetos/fichaArmadura_mp_guailla_ruby');

describe('Prueba generar ficha del bus', () => {

    test('Contiene la propiedad modelo', () => {
        const resultado = generarFichaArmadura_mp_guailla_ruby('Mark 85', 90);
        expect(resultado).toHaveProperty('modelo');
    });

    test('Comprueba los sistemas por valores de las propiedades', () => {
        const resultado = generarFichaArmadura_mp_guailla_ruby('Mark 85', 90);
        expect(resultado).toMatchObject(
            {
                estado: 'OPERATIVA',
                sistemas: {
                    motor: true
                }
            }
        );
    });
});
