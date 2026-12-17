/**
 * Reporte de Consola - Café Origen v0.1 (Plantilla Base)
 * Ejecuta este archivo para probar tus funciones: node src/reporte.js
 */
const ventas  = require("./datos");
const catalogo = require("./catalogo");
const ventasDiarias = require("./ventasDiarias");
const {
  valorVendido,
  totalVendido,
  unidadesVendidas,
  ventaMayor,
  ventasPorCiudad,
  totalCiudadUnaPasada,
  promedio,
  ventasValidas,
  resumenVentas,
  totalPorCiudad,
  unidadesPorProduct,
  topProductosPorValor,
  ventasDelDia,
  clientesRecurrentesSet,
  comboRegalo,
  productoEstrellaPorCiudad,
  primerClienteUnico,
  mejorSemana,
  parMasCercano
} = require("./analitica");

 


console.log("==============================================================");
console.log("         REPORTE DE ANALÍTICA - CAFÉ ORIGEN v0.1              ");
console.log("==============================================================\n");

// ----------------------------------------------------------------------------
// 1. EXPLORACIÓN INICIAL DE DATOS (Minirreto 1)
// ----------------------------------------------------------------------------
console.log("--- 1. EXPLORACIÓN DE LA MUESTRA (Minirreto 1) ---");
console.log("Cantidad de registros:", ventas.length);
console.log("Primer registro      :", ventas[0]);
console.log("Último registro      :", ventas.at(-1));
console.log();

// ----------------------------------------------------------------------------
// 2. INDICADORES CON CICLOS FOR...OF (Minirreto 2)
// ----------------------------------------------------------------------------
console.log("--- 2. INDICADORES CON CICLOS (Minirreto 2) ---");
console.log("Valor primera venta  :", valorVendido(ventas[0]));
console.log("Total vendido        :", totalVendido(ventas));
console.log("Total unidades       :", unidadesVendidas(ventas));
console.log("Venta mayor valor    :", ventaMayor(ventas));
console.log("Ventas en Medellín   :", ventasPorCiudad(ventas, "Medellín"));
console.log("Total Medellín (una pasada):", totalCiudadUnaPasada(ventas, "Medellín"));
console.log("Clientes recurrentes :", clientesRecurrentesSet(ventas));
console.log("Promedio por venta   :", promedio(ventas));
console.log();

// ----------------------------------------------------------------------------
// 3. AGRUPACIONES Y RANKINGS CON MÉTODOS DE ARREGLO (Minirreto 3)
// ----------------------------------------------------------------------------
console.log("--- 3. AGRUPACIONES Y TOP K CON MÉTODOS (Minirreto 3) ---");
console.log("Ventas válidas       :", ventasValidas(ventas));
console.log("Resumen de ventas    :", resumenVentas(ventas));
console.log("Total por ciudad     :", totalPorCiudad(ventas));
console.log("Unidades por producto:", unidadesPorProduct(ventas));
console.log("Top 3 productos ($)  :", topProductosPorValor(ventas, 3));
console.log();

// ----------------------------------------------------------------------------
// 4. VERIFICACIÓN DE INMUTABILIDAD (Minirreto 4)
// ----------------------------------------------------------------------------
console.log("--- 4. VERIFICACIÓN DEL ARREGLO ORIGINAL (Minirreto 4) ---");
console.log("Las ventas de la fecha 2026-09-06 : " + ventasDelDia(ventas, "2026-09-06"))
console.log("Las ventas de la fecha 2026-09-09 : " + ventasDelDia(ventas, "2026-09-09"))
console.log("¿Sigue teniendo 12 registros? :", ventas.length === 12);
console.log("¿El primero sigue siendo ID 1?:", ventas[0].id === 1);
console.log("==============================================================");

console.log("--- 5. CAMPAÑA DE FIN DE AÑO ---");
console.log("Combo para tarjeta de $87.000:", comboRegalo(catalogo, 87000));
console.log("Producto estrella por ciudad:", [...productoEstrellaPorCiudad(ventas)]);
console.log("Primer cliente con una compra:", primerClienteUnico(ventas));
console.log("Mejor semana (7 días):", mejorSemana(ventasDiarias, 7));
console.log("Par cercano a $100.000:", parMasCercano(catalogo, 100000));
console.log("Par cercano a $140.000:", parMasCercano(catalogo, 140000));
console.log("Par cercano a $40.000:", parMasCercano(catalogo, 40000));