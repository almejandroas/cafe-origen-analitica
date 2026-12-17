// src/medir.js
const { performance } = require("node:perf_hooks");
const { generarVentas } = require("./generador");
const {
  totalVendido,
  ventaMayor,
  totalPorCiudad,
  primeraVenta,
  clientesRecurrentes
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

function medirTiempoClientesRecurrentes(n) {
  const ventas = generarVentas(n);
  const etiqueta = `clientesRecurrentes-${n}`;

  console.time(etiqueta);
  const inicio = performance.now();
  clientesRecurrentes(ventas);
  const tiempoMs = performance.now() - inicio;
  console.timeEnd(etiqueta);

  return { n, tiempoMs };
}

const tamanosTiempo = [1000, 2000, 4000, 8000, 16000];
const medicionesTiempo = tamanosTiempo.map(medirTiempoClientesRecurrentes);
const medicion16k = medicionesTiempo[medicionesTiempo.length - 1];
const factorEstimacion100k = (100000 / medicion16k.n) ** 2;
const estimacion100kMs = medicion16k.tiempoMs * factorEstimacion100k;
const estimacion1mMs = medicion16k.tiempoMs * (1000000 / medicion16k.n) ** 2;

console.log(
  `Estimación O(n²) para 100.000: ${(estimacion100kMs / 1000).toFixed(2)} s`
);

if (estimacion100kMs < 120000) {
  medicionesTiempo.push(medirTiempoClientesRecurrentes(100000));
} else {
  console.log("Se omite n=100.000: la estimación es de dos minutos o más.");
}

console.log(
  `Estimación O(n²) para 1.000.000: ${(estimacion1mMs / 1000).toFixed(2)} s`
);
console.log("TIEMPOS DE CLIENTES RECURRENTES (ms)");
console.table(
  medicionesTiempo.map(({ n, tiempoMs }) => ({
    n,
    tiempoMs: Number(tiempoMs.toFixed(3))
  }))
);
