const { costoTotalCombustible } = require('../src/costoTotalCombustible');

test('costoTotalCombustible', () => {
    const resultado = costoTotalCombustible(50, 2, 0.25);
    expect(resultado).toBe(125);
});