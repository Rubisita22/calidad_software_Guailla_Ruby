function generarFichaArmadura_mp_guailla_ruby(
    modelo, combustible) {
    return {
        modelo,
        combustible,
        sistemas: {
            motor: combustible >= 30,
            frenos: combustible >= 20,
            luces: combustible >= 40
        },
        estado: combustible >= 50 ? 'OPERATIVA' : 'REPOSTAJE'
    };
}

module.exports = {
    generarFichaArmadura_mp_guailla_ruby
};
