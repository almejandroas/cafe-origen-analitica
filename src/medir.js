// src/medir.js
const { generarVentas } = require("./generador");
const {
  totalVendido,
  ventaMayor,
  totalPorCiudad,
  primeraVenta
} = require("./analitica");

const tamanos = [100, 1000, 10000, 100000];

const resultados = [];

for (const n of tamanos) {
  const ventas = generarVentas(n);

  const crearContador = () => ({ visitas: 0, comparaciones: 0, operaciones: 0 });
  const contadorTotal = crearContador();
  const contadorMayor = crearContador();
  const contadorCiudad = crearContador();
  const contadorPrimera = crearContador();

  totalVendido(ventas, contadorTotal);
  ventaMayor(ventas, contadorMayor);
  totalPorCiudad(ventas, contadorCiudad);
  primeraVenta(ventas, contadorPrimera);

  resultados.push({
    n,
    totalVendido: contadorTotal.operaciones,
    ventaMayor: contadorMayor.operaciones,
    totalPorCiudad: contadorCiudad.operaciones,
    primeraVenta: contadorPrimera.operaciones
  });
}

console.log("MEDICIÓN DE OPERACIONES");
console.table(resultados);
