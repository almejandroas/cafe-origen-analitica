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
