function obtenerHeroesDisponibles_mp_guailla_ruby(
    unidades) {
    return unidades.filter(unidad =>
        unidad.combustible && !unidad.enRuta
    ).map(unidad => unidad.placa);
}

function obtenerObjetosHeroesDisponibles_mp_guailla_ruby(
    unidades) {
    return unidades.filter(unidad =>
        unidad.combustible >= 50 && !unidad.enRuta
    );
}

module.exports = {
    obtenerHeroesDisponibles_mp_guailla_ruby,
    obtenerObjetosHeroesDisponibles_mp_guailla_ruby
};
