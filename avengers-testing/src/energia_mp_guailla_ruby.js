function calcularEnergiaRestante_mp_guailla_ruby(
    combustibleInicial,
    cantidadViajes,
    consumoPorViaje) {
    const combustibleConsumido = cantidadViajes * consumoPorViaje;
    const combustibleRestante = combustibleInicial - combustibleConsumido;
    return combustibleRestante;
}

module.exports = { calcularEnergiaRestante_mp_guailla_ruby };
