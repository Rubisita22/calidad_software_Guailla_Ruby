function costoTotalCombustible_mp_guailla_ruby(
    cantidadGalones,
    costoPorGalon,
    impuesto) {
    const subtotal = cantidadGalones * costoPorGalon;
    const total = subtotal + (subtotal * impuesto);
    return total;
}

module.exports = { costoTotalCombustible_mp_guailla_ruby };
