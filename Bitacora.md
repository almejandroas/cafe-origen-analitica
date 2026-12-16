# 📓 Bitácora — Café Origen v0.1

## 📖 Diccionario de datos

Cada venta es un objeto con los siguientes campos:

| Campo      | Tipo     | Descripción                     |
|------------|----------|---------------------------------|
| `id`       | `number` | Identificador de la venta       |
| `fecha`    | `string` | Fecha de la venta               |
| `cliente`  | `string` | Tipo o nombre del cliente       |
| `producto` | `string` | Producto vendido                |
| `ciudad`   | `string` | Ciudad donde se hizo la venta   |
| `cantidad` | `number` | Unidades vendidas               |
| `precio`   | `number` | Precio por unidad               |

### ⚠️ Casos borde detectados

- **Clientes**: el mismo tipo de cliente se repite varias veces en la muestra.
- **Ciudades**: el formato no es uniforme; hay nombres en mayúscula, en minúscula y con o sin tildes (problema de *case sensitivity*).
- **Cantidades**: hay registros con `cantidad = 0`, lo que significa que no se vendió nada.

**Decisión:** normalizar y ordenar los datos para que sean consistentes e identificables (por ejemplo, ciudades en minúscula y ventas con cantidad mayor a 0).

## 🧮 Pseudocódigo de los indicadores

Lo que se pide calcular:

- Cuánto se vendió (total de ventas).
- Cantidad de unidades (cuánto salió).
- Venta mayor.
- Promedio de compra (total dividido entre la cantidad).

**1. Cuánto se vendió**

```
Algoritmo cuantoSeVendio(ventas)
    entero acum = 0, i
    para (i = 0 hasta ventas.length - 1, i++)
        acum = acum + ventas.precio[i] * ventas.cantidad[i]
    fin para
    return acum
```

**2. Venta más grande**

```
Algoritmo ventaMasGrande(ventas)
    real vMY = ventas.precio[0] * ventas.cantidad[0]
    entero i
    para (i = 1 hasta ventas.length - 1, i++)
        si vMY < ventas.precio[i] * ventas.cantidad[i] entonces
            vMY = ventas.precio[i] * ventas.cantidad[i]
        fin si
    fin para
    return vMY
```

**3. Cantidad vendida**

```
Algoritmo cantidadVendida(ventas)
    entero acum = 0, i
    para (i = 0 hasta ventas.length - 1, i++)
        acum = acum + ventas.cantidad[i]
    fin para
    return acum
```

**4. Promedio del ticket**

```
Algoritmo promedioTicket(ventas)
    real prom
    real tot = cuantoSeVendio(ventas)
    entero cantidad = cantidadVendida(ventas)

    prom = tot / cantidad

    return prom
```

## 🔍 Preguntas guía del análisis

| Pregunta | Respuesta |
|----------|-----------|
| ¿Qué recorro? | El arreglo de ventas. |
| ¿Qué filtro? | Las ventas cuya cantidad sea mayor a 0. |
| ¿Qué transformo? | El arreglo, para obtener cantidades o valores específicos. |
| ¿Qué acumulo? | Las ventas por ciudad. |
| ¿Cómo agrupo? | Con `reduce`, usando claves concretas (ciudad, producto) como llaves de un objeto. |

## 📈 Predicción y medición de operaciones

### Predicción previa

Antes de ejecutar `node src/medir.js`, predigo que al multiplicar `n` por 10:

| Función | Predicción |
|---------|------------|
| `totalVendido` | Las visitas crecen 10 veces; operaciones proporcionales a `n`. |
| `ventaMayor` | Las visitas y comparaciones crecen aproximadamente 10 veces; operaciones proporcionales a `n`. |
| `totalPorCiudad` | Las visitas y comparaciones crecen 10 veces; operaciones proporcionales a `n`. |
| `primeraVenta` | Las operaciones no crecen: solo consulta la primera venta. |

Para este conteo, una operación es una visita a un elemento o una comparación explícita del algoritmo. El contador suma ambas categorías en `operaciones`; no incluye asignaciones ni el control interno del bucle.

### Resultados

La tabla de `src/medir.js` muestra los siguientes conteos para las cuatro entradas. Son deterministas porque los contadores dependen de `n`, no de los valores aleatorios generados:

| `n` | `totalVendido` | `ventaMayor` | `totalPorCiudad` | `primeraVenta` |
|----:|---------------:|-------------:|-----------------:|----------------:|
| 100 | 100 | 200 | 200 | 2 |
| 1.000 | 1.000 | 2.000 | 2.000 | 2 |
| 10.000 | 10.000 | 20.000 | 20.000 | 2 |
| 100.000 | 100.000 | 200.000 | 200.000 | 2 |

Al pasar de 100 a 1.000 ventas, las tres primeras funciones multiplican por 10 sus operaciones, mientras `primeraVenta` permanece en 2. Esto coincide con la predicción.

### Clasificación Big O

- **`totalVendido`: O(n).** Recorre todas las ventas una vez y suma su valor; el contador registra `n` visitas.
- **`ventaMayor`: O(n).** Visita las ventas y compara cada una con el máximo actual; sus operaciones son `2n` para entradas no vacías.
- **`totalPorCiudad`: O(n).** Recorre una vez las ventas y consulta/acumula el total de cada ciudad; registra una visita y una comparación por elemento.
- **`primeraVenta`: O(1).** Comprueba si el arreglo está vacío y, si no, lee solo su primer elemento; registra 2 operaciones para estos tamaños.
- **`generarVentas`: O(n).** Su bucle crea una venta por iteración hasta completar `n`.

Ninguna de las funciones medidas es `O(n²)`: no hay bucles anidados ni se compara cada elemento con todos los demás.
