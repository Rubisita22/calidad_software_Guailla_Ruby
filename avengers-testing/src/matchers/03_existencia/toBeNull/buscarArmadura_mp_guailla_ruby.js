function buscarArmadura_mp_guailla_ruby(
    buses, modelo) {
    const bus = buses.find(elemento => elemento.modelo === modelo);

    return bus || null;
}

module.exports = { buscarArmadura_mp_guailla_ruby };
