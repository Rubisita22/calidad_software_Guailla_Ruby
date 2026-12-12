function calcularPoderMjolnir_mp_guailla_ruby(
    capacidadBase, cantidadViajes, hayTrafico) {
    let pasajeros = capacidadBase + cantidadViajes * 25;
    if (hayTrafico) {
        // el tráfico no modifica la cantidad de pasajeros transportados
    }
    return pasajeros;
}

function calcularProduccionEnergetica_mp_guailla_ruby(
    tanquePrincipal,
    tanqueSecundario,
    tanqueAuxiliar
) {
    return tanquePrincipal +
        tanqueSecundario +
        tanqueAuxiliar;
}

function procesarLecturaEnergetica_mp_guailla_ruby(lectura) {
    return Number(lectura);
}

module.exports = {
    calcularPoderMjolnir_mp_guailla_ruby,
    calcularProduccionEnergetica_mp_guailla_ruby,
    procesarLecturaEnergetica_mp_guailla_ruby
};
