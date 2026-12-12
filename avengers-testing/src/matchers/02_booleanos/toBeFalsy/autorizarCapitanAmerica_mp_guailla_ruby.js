function autorizarCapitanAmerica_mp_guailla_ruby(combustible, nivelFrenos) {
    return combustible >= 50 && nivelFrenos > 50;
}

module.exports = { autorizarCapitanAmerica_mp_guailla_ruby };
