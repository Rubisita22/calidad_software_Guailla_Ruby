function generarCodigoMision_mp_guailla_ruby(
    nivel, numeroRuta) {
    const numero = String(numeroRuta).padStart(4, '0');
    return `TRANS-${nivel.toUpperCase()}-${numero}`;
}

function transferirEnergia_mp_guailla_ruby(
    combustibleOrigen,
    combustibleDestino,
    cantidad
) {
    if (cantidad <= 0) {
        throw new Error(
            'La cantidad debe ser mayor que cero'
        );
    }
    if (cantidad > combustibleOrigen) {
        throw new Error(
            'Combustible insuficiente'
        );
    }
    if (combustibleDestino + cantidad > 100) {
        throw new Error(
            'Capacidad maxima superada'
        );
    }
    return {
        combustibleOrigen: combustibleOrigen - cantidad,
        combustibleDestino: combustibleDestino + cantidad
    };
}

module.exports = {
    generarCodigoMision_mp_guailla_ruby,
    transferirEnergia_mp_guailla_ruby
};
