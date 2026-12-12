const { buscarArmadura_mp_guailla_ruby } =
    require('../../../../src/matchers/03_existencia/toBeNull/buscarArmadura_mp_guailla_ruby');

describe('Prueba de buscar bus por modelo', () => {
    test('Buscar bus que devuelva null', () => {
        const busesEvaluar = [
            { placa: 'PBA-1234', modelo: 'X35', capacidad: 80 },
            { placa: 'PBC-5678', modelo: 'Z54', capacidad: 70 },
            { placa: 'PBD-9012', modelo: 'X75', capacidad: 80 }
        ];
        const modeloBuscar = 'X77';
        const resultado = buscarArmadura_mp_guailla_ruby(busesEvaluar, modeloBuscar);
        expect(resultado).toBeNull();
    });
});
