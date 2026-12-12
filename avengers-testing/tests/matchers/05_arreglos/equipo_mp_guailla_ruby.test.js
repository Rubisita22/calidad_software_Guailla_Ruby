const {
    obtenerHeroesDisponibles_mp_guailla_ruby,
    obtenerObjetosHeroesDisponibles_mp_guailla_ruby
} = require('../../../src/matchers/05_arreglos/equipo_mp_guailla_ruby');

describe('Prueba de obtener unidades disponibles', () => {

    test('Incluye la unidad PBA-1234 entre las disponibles', () => {
        const unidades = [
            { placa: 'PBA-1234', combustible: 90, enRuta: false },
            { placa: 'PBC-5678', combustible: 80, enRuta: true },
            { placa: 'PBD-9012', combustible: 70, enRuta: false },
        ];

        const resultado = obtenerHeroesDisponibles_mp_guailla_ruby(unidades);
        expect(resultado).toContain('PBA-1234');
    });
});

describe('Prueba de obtener objetos de unidades disponibles', () => {

    test('Contiene el objeto de la unidad PBA-1234', () => {
        const unidades = [
            { placa: 'PBA-1234', combustible: 90, enRuta: false },
            { placa: 'PBC-5678', combustible: 80, enRuta: true },
            { placa: 'PBD-9012', combustible: 70, enRuta: false },
        ];

        const resultado = obtenerObjetosHeroesDisponibles_mp_guailla_ruby(unidades);
        expect(resultado).toContainEqual(
            { placa: 'PBA-1234', combustible: 90, enRuta: false }
        );
    });

    test('Determinar tamaño del arreglo', () => {
        const unidades = [
            { placa: 'PBA-1234', combustible: 90, enRuta: false },
            { placa: 'PBC-5678', combustible: 80, enRuta: true },
            { placa: 'PBD-9012', combustible: 70, enRuta: false },
        ];

        const resultado = obtenerObjetosHeroesDisponibles_mp_guailla_ruby(unidades);
        expect(resultado).toHaveLength(2);
    });
});
