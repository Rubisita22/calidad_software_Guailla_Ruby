const { obtenerEnergia_mp_guailla_ruby } =
    require('../../../../src/matchers/03_existencia/toBeUndefined/obtenerEnergia_mp_guailla_ruby');

describe('Prueba de buscar combustible de una unidad', () => {

    test('Buscar y mostrar combustible undefined', () => {
        const unidades = [
            { placa: 'PBA-1234', modelo: 'X35', combustible: 80 },
            { placa: 'PBC-5678', modelo: 'Z54', combustible: 70 },
            { placa: 'PBD-9012', modelo: 'X75', combustible: 80 },
        ];
        const placaBuscar = 'XYZ-0000';
        const resultado = obtenerEnergia_mp_guailla_ruby(
            unidades, placaBuscar);
        expect(resultado).toBeUndefined();
    });

    test('Buscar y mostrar combustible definido', () => {
        const unidades = [
            { placa: 'PBA-1234', modelo: 'X35', combustible: 80 },
            { placa: 'PBC-5678', modelo: 'Z54', combustible: 70 },
            { placa: 'PBD-9012', modelo: 'X75', combustible: 80 },
        ];
        const placaBuscar = 'PBA-1234';
        const resultado = obtenerEnergia_mp_guailla_ruby(
            unidades, placaBuscar);
        expect(resultado).toBeDefined();
    });

});
