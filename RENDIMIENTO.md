# Rendimiento del motor de analítica

## Alcance y método

El inventario incluye las funciones exportadas por `src/analitica.js` y `generarVentas` de `src/generador.js`. Se excluye el arreglo de entrada al clasificar espacio, pero sí se cuentan los arreglos, objetos y resultados que cada función crea.

Las mediciones se hicieron con 10.000 ventas generadas. Para cada función se hizo una ejecución de calentamiento y se registró la mediana de cinco ejecuciones sobre los mismos datos; la generación se cronometró aparte. `valorVendido` se midió como 10.000 llamadas, una por venta. Los tiempos dependen del equipo, Node.js y la carga del proceso. En las funciones con contador también se anotan las operaciones que registra el modelo del proyecto.

## Funciones del motor

`n` es el número de ventas; `m` es el número de ventas de la ciudad consultada; `c`, `p` y `r` son la cantidad de ciudades, productos y clientes distintos, respectivamente.

| Función | Qué hace | Complejidad temporal | Complejidad espacial | Justificación | Operaciones o tiempo medido con 10.000 ventas |
|---|---|---:|---:|---|---|
| `generarVentas` | Crea ventas aleatorias con el esquema del Día 1. | O(n) | O(n) | Una iteración y un objeto de salida por venta. | 1,159 ms; crea 10.000 objetos. |
| `valorVendido` | Multiplica cantidad por precio para una venta. | O(1) | O(1) | Una operación aritmética; no guarda colecciones. | 0,081 ms por 10.000 llamadas. |
| `registrarOperacion` (privada) | Incrementa el contador de visitas, comparaciones y operaciones. | O(1) por llamada | O(1) | Actualiza campos del contador recibido. | No se cronometró aislada; 10.000 llamadas desde `totalVendido` instrumentado. |
| `totalVendido` | Suma el valor de todas las ventas. | O(n) | O(1) | Recorre una vez y conserva un acumulador. | 0,104 ms; 10.000 visitas registradas. |
| `unidadesVendidas` | Suma las unidades vendidas. | O(n) | O(1) | Un ciclo y un acumulador escalar. | 0,159 ms; 10.000 iteraciones. |
| `ventaMayor` | Devuelve la venta de mayor valor. | O(n) | O(1) | Compara cada venta con el máximo actual. | 0,042 ms; 20.000 operaciones registradas. |
| `promedio` | Divide el total vendido entre las unidades. | O(n) | O(1) | Llama a dos recorridos lineales secuenciales. | 0,162 ms; aproximadamente 20.000 visitas. |
| `ventasPorCiudad` | Suma ventas de una ciudad normalizada. | O(n) | O(1) | Revisa todas las ventas y mantiene una suma. | 0,362 ms; 10.000 visitas y hasta 10.000 comparaciones. |
| `totalCiudadCadena` | Normaliza, filtra, calcula valores y suma mediante `map`, `filter`, `map` y `reduce`. | O(n) | O(n) | Cuatro pasadas sobre el arreglo o su subconjunto; crea tres arreglos. | 0,460 ms; 24.882 callbacks (n=10.000, m=2.441), tres arreglos. |
| `totalCiudadUnaPasada` | Suma el valor de las ventas de una ciudad en un ciclo. | O(n) | O(1) | Un recorrido y un acumulador; no crea arreglos intermedios. | 0,305 ms; 10.000 visitas y comparaciones. |
| `totalVendidoM` | Suma el valor con `reduce`. | O(n) | O(1) | El acumulador es escalar y no se transforma el arreglo. | 0,066 ms; 10.000 llamadas al callback. |
| `unidadesVendidasM` | Suma unidades con `reduce`. | O(n) | O(1) | Un callback por venta y un acumulador escalar. | 0,083 ms; 10.000 llamadas al callback. |
| `ventasPorCiudadM` | Suma ventas coincidentes con una ciudad usando `reduce`. | O(n) | O(1) | Revisa cada venta y acumula un número. | 0,253 ms; 10.000 callbacks y comparaciones. |
| `totalPorCiudad` | Agrupa el valor vendido por ciudad. | O(n) | O(c), peor caso O(n) | Recorre las ventas; el objeto de salida crece con las ciudades distintas. | 0,846 ms; 20.000 operaciones registradas. El generador usa cuatro ciudades. |
| `primeraVenta` | Devuelve el primer registro o `null`. | O(1) | O(1) | Solo revisa el tamaño y accede al índice cero. | Menos de 0,001 ms; 2 operaciones registradas. |
| `clientesRecurrentes` | Busca clientes que aparecen más de una vez. | O(n²) | O(r), peor caso O(n) | El ciclo anidado compara cada venta con todas las demás; `includes` añade búsquedas. | 684,471 ms; 100.000.000 comparaciones del ciclo anidado, más `includes`. |
| `unidadesPorProduct` | Agrupa unidades por producto. | O(n) | O(p), peor caso O(n) | Un recorrido y un objeto con una clave por producto distinto. | 0,366 ms; 10.000 callbacks. El generador usa cinco productos. |
| `topProductosPorValor` | Agrupa importes, ordena y devuelve los primeros `k` productos. | O(n + p log p); peor caso O(n log n) | O(p), peor caso O(n) | Reduce las ventas y ordena las `p` claves agrupadas; crea arreglos de entradas y resultados. | 0,356 ms; 10.000 callbacks y ordenamiento de cinco productos. |
| `ventasValidas` | Devuelve ventas con cantidad positiva. | O(n) | O(n) | `filter` inspecciona todos los registros y crea un arreglo. | 0,115 ms; 10.000 comprobaciones. |
| `resumenVentas` | Filtra ventas válidas y crea registros resumidos. | O(n) | O(n) | Hace un filtrado y un mapeo, ambos lineales, con arreglos de salida. | 0,350 ms; 20.000 callbacks. |
| `ventasDelDia` | Suma el valor vendido en una fecha. | O(n) | O(1) | `reduce` recorre las ventas con un acumulador escalar. | 0,072 ms; 10.000 callbacks. |

Para `topProductosPorValor`, el generador mantiene `p=5`; por eso esa medición concreta es lineal. Si una entrada arbitraria contiene un número de productos distintos proporcional a `n`, el ordenamiento puede hacer que el tiempo sea O(n log n).

## Proyección

Las proyecciones toman las medianas medidas con 10.000 ventas y aplican el crecimiento de cada complejidad: ×100 para O(n), ×10.000 para O(n²) y constante para O(1). Son estimaciones del trabajo de las funciones, no del tiempo de imprimir el reporte completo.

| Función | Proyección para 1.000.000 de ventas |
|---|---:|
| `generarVentas` | 115,9 ms |
| `valorVendido` | 8,1 ms para un millón de llamadas (una llamada individual es O(1)). |
| `registrarOperacion` | O(1) por llamada; el costo agregado depende de cuántas operaciones se registren. |
| `totalVendido` | 10,4 ms |
| `unidadesVendidas` | 15,9 ms |
| `ventaMayor` | 4,2 ms |
| `promedio` | 16,2 ms |
| `ventasPorCiudad` | 36,2 ms |
| `totalCiudadCadena` | 46,0 ms |
| `totalCiudadUnaPasada` | 30,5 ms |
| `totalVendidoM` | 6,6 ms |
| `unidadesVendidasM` | 8,3 ms |
| `ventasPorCiudadM` | 25,3 ms |
| `totalPorCiudad` | 84,6 ms con el conjunto fijo de cuatro ciudades. |
| `primeraVenta` | Menos de 0,001 ms; O(1). |
| `clientesRecurrentes` | Aproximadamente 1 h 54 min, escalando la medición de 10.000 como O(n²). |
| `unidadesPorProduct` | 36,6 ms con el conjunto fijo de cinco productos. |
| `topProductosPorValor` | 35,6 ms con cinco productos fijos; podría crecer más si `p` aumenta junto con `n`. |
| `ventasValidas` | 11,5 ms |
| `resumenVentas` | 35,0 ms |
| `ventasDelDia` | 7,2 ms por llamada. |

El cálculo del reporte actual —incluyendo una llamada a `clientesRecurrentes` y las funciones lineales que usa `src/reporte.js`— ronda **1 h 54 min** para un millón de ventas, sin contar la generación de los datos, la salida de grandes arreglos por consola ni pausas del recolector de basura. Como comprobación, una medición anterior de 100.000 ventas para `clientesRecurrentes` dio 97,065 s; extrapolar desde ese punto da cerca de 2 h 42 min para un millón. Por la variación entre ejecuciones, la proyección de esa función debe leerse como un orden de magnitud (aproximadamente 1 h 54 min–2 h 42 min), no como una garantía.

## Riesgos

Criterio: primero el crecimiento temporal asintótico y el tiempo observado con 10.000 ventas; después, la memoria adicional que puede crecer con el tamaño de entrada.

1. **`clientesRecurrentes` — riesgo muy alto.** Es O(n²), ya tarda 684,471 ms con 10.000 ventas y la proyección a un millón supera una hora.
2. **`topProductosPorValor` — riesgo condicional.** Su ordenamiento es O(p log p). Con el generador, `p=5` y el comportamiento es lineal; si crece la cantidad de productos distintos, el ordenamiento puede acercarse a O(n log n).
3. **Funciones lineales que crean colecciones O(n).** `totalCiudadCadena`, `ventasValidas`, `resumenVentas` y `generarVentas` pueden retener arreglos u objetos proporcionales a las ventas; el riesgo principal es la presión de memoria.
4. **Agrupaciones por clave.** `totalPorCiudad` y `unidadesPorProduct` usan memoria O(c) y O(p). Las listas fijas del generador acotan esos valores, pero datos con muchas claves distintas hacen crecer los objetos.
5. **Recorridos lineales con memoria O(1).** Las demás funciones escalan en tiempo lineal o constante y conservan solo acumuladores; son las de menor riesgo relativo.

## Plan de optimización

La prioridad es `clientesRecurrentes`. Hoy, para cada venta se vuelve a recorrer todo el arreglo para contar apariciones y luego `recurrentes.includes` puede volver a recorrer la lista acumulada.

Sin cambiarla todavía, la mejora propuesta es guardar la frecuencia de cada cliente en un `Map`: una primera pasada cuenta cuántas ventas tiene cada cliente y una segunda pasada selecciona las frecuencias mayores que uno. Así se evita repetir la búsqueda completa y se reemplaza el tiempo cuadrático por O(n), usando memoria O(r) para las frecuencias.


