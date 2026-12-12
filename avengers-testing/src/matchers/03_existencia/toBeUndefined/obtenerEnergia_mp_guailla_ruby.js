function obtenerEnergia_mp_guailla_ruby(
    unidades, placa) {
    const unidad = unidades.find(
        unidad => unidad.placa === placa);
    return unidad?.combustible;
}

module.exports = { obtenerEnergia_mp_guailla_ruby };
