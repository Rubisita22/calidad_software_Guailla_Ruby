const { autorizarCapitanAmerica_mp_guailla_ruby } =
    require('../../../../src/matchers/02_booleanos/toBeFalsy/autorizarCapitanAmerica_mp_guailla_ruby');

describe('Autorización de salida de bus por frenos', () => {
    test('Esperar negativa de autorizar la salida del bus', () => {
        const combustible = 60;
        const nivelFrenos = 40;

        const resultado = autorizarCapitanAmerica_mp_guailla_ruby(combustible, nivelFrenos);
        expect(resultado).toBeFalsy();
    });
});
