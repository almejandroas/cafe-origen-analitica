# Café Origen v0.1 — Analítica de ventas

## ¿Qué es el proyecto?

Café Origen v0.1 es un proyecto de analítica de ventas hecho en JavaScript (Node.js). Toma una muestra de ventas de una cafetería (12 registros) y calcula indicadores, agrupaciones y rankings con funciones puras, mostrando los resultados en un reporte por consola.

El proyecto está organizado por minirretos:

1. **Exploración de datos**: cantidad de registros, primer y último registro.
2. **Indicadores con ciclos `for...of`**: totales, promedios y búsquedas simples.
3. **Agrupaciones y rankings con métodos de arreglo**: `filter`, `map`, `reduce` y `sort`.
4. **Verificación de inmutabilidad**: comprobar que las funciones no modifican el arreglo original.

## Estructura

```
src/
├── datos.js       # Muestra de ventas (arreglo de objetos)
├── analitica.js   # Funciones de análisis
└── reporte.js     # Reporte de consola que prueba las funciones
README.md
```

## Cómo ejecutarlo

Requisitos: tener [Node.js](https://nodejs.org) instalado. No hay dependencias externas.

Desde la raíz del proyecto, ejecuta:

```bash
node src/reporte.js
```

El reporte se imprime en la consola, dividido en secciones por minirreto.

## ¿Qué preguntas responde?

**Exploración**
- ¿Cuántas ventas hay en la muestra y cómo se ven el primer y el último registro?

**Indicadores generales**
- ¿Cuánto dinero generó una venta (`valorVendido`)?
- ¿Cuánto se vendió en total (`totalVendido`)?
- ¿Cuántas unidades se vendieron (`unidadesVendidas`)?
- ¿Cuál fue la venta de mayor valor (`ventaMayor`)?
- ¿Cuántas ventas hubo en una ciudad, por ejemplo Medellín (`ventasPorCiudad`)?
- ¿Cuál es el valor promedio por venta (`promedio`)?

**Agrupaciones y rankings**
- ¿Qué ventas son válidas, por ejemplo con cantidad mayor a cero (`ventasValidas`)?
- ¿Cómo se ve un resumen de cada venta con ciudad normalizada y total (`resumenVentas`)?
- ¿Cuánto se vendió por ciudad (`totalPorCiudad`)?
- ¿Cuántas unidades se vendieron por producto (`unidadesPorProduct`)?
- ¿Cuáles son los k productos que más dinero generaron (`topProductosPorValor`)?
- ¿Qué ventas ocurrieron en un día específico (`ventasDelDia`)?

**Calidad del código**
- ¿Las funciones respetan el arreglo original, sin modificarlo ni cambiar su tamaño?

## Notas

- Los valores monetarios se pueden mostrar en pesos colombianos con `toLocaleString("es-CO", { style: "currency", currency: "COP" })`.
- Las funciones no mutan el arreglo de entrada; al ordenar se trabaja sobre copias.
