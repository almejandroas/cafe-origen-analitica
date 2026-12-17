const ventas = require("./datos");
//---------------------------------- Mini Reto 2--------------------

//----------------- fUNCION PARA ENCONTRAR VALORVENDIDO SOLO POR UNIDAD----------

function valorVendido (venta){
    return venta.cantidad * venta.precio;
}

function registrarOperacion(contador, tipo) {
  if (!contador) return;

  contador[tipo] = (contador[tipo] || 0) + 1;
  contador.operaciones = (contador.operaciones || 0) + 1;
}

//------------------------ TOTAL VENDIDO LLAMANDO LA FUNCION VALORVENDIDO------------------

function totalVendido(ventas, contador){
  let total = 0;

  for (const venta of ventas) {
    registrarOperacion(contador, "visitas");
    total += valorVendido(venta);
  }

  return total;
}

//-----------FUNCIÓN PARA DEVOLVER LAS UNIDADES QUE SE VENDIERON----------

function unidadesVendidas(ventas){
  let acum = 0;

  for(const venta of ventas)
    acum = acum + venta.cantidad

  return acum;
}

//-----------Vamos a encontrar la venta mayor de todo el arreglo------------------

function ventaMayor(ventas, contador){
  registrarOperacion(contador, "comparaciones");
  if (ventas.length === 0) return null;

  let mayor = ventas[0];
  let valorMayor = valorVendido(mayor);
  registrarOperacion(contador, "visitas");

  for (let i = 1; i < ventas.length; i++){
    const venta = ventas[i];
    registrarOperacion(contador, "visitas");
    registrarOperacion(contador, "comparaciones");

    const valorActual = valorVendido(venta);
    if (valorActual > valorMayor){
      mayor = venta;
      valorMayor = valorActual;
    }
  }

  return mayor;
}

//-------------------Ticket Promedio---------------------


function promedio(ventas){
  return totalVendido(ventas)/unidadesVendidas(ventas)
}

//-------------------------------Ventas por ciudad-------------------------

function ventasPorCiudad(ventas, ciudad){
  let ventasPorCiudad = 0;
  for (const venta of ventas){
      if (ciudad.toLowerCase() === venta.ciudad.trim().toLowerCase()){
        ventasPorCiudad = ventasPorCiudad + valorVendido(venta)
      }
  }

  return ventasPorCiudad

}

function totalCiudadCadena(ventas, ciudad) {
  const ciudadBuscada = ciudad.trim().toLowerCase();

  return ventas
    .map((venta) => ({
      ciudad: venta.ciudad.trim().toLowerCase(),
      cantidad: venta.cantidad,
      precio: venta.precio
    }))
    .filter((venta) => venta.ciudad === ciudadBuscada)
    .map((venta) => venta.cantidad * venta.precio)
    .reduce((total, valor) => total + valor, 0);
}

function totalCiudadUnaPasada(ventas, ciudad) {
  const ciudadBuscada = ciudad.trim().toLowerCase();
  let total = 0;

  for (const venta of ventas) {
    if (venta.ciudad.trim().toLowerCase() === ciudadBuscada) {
      total += valorVendido(venta);
    }
  }

  return total;
}

//-----------------------------Impresiones---------------------
// console.log("El total vendido es: " + totalVendido(ventas));

// console.log("Las unidades vendidas son: " + unidadesVendidas(ventas));

// console.log(ventaMayor(ventas));

// console.log("el promedio de las ventas es: " + promedio(ventas));

// console.log(ventasPorCiudad(ventas , "medellín"))


//----------------------------------Mini Reto 3-----------------------------------------------

//--------Acá estoy utilizando el reduce acumulador es el que obtiene el valor, venta es el que recorre el arreglo de ventas para total ventas-------------
function totalVendidoM(ventas){
  let totVendido = ventas.reduce((acumulador,venta)=>{
    acumulador = acumulador + valorVendido(venta);
    return acumulador
  },0)

  return totVendido
}

//--------Acá estoy utilizando el reduce acumulador es el que obtiene el valor, venta es el que recorre el arreglo de ventas, para total unidades -------------
function unidadesVendidasM(ventas){

  let totUnidades = ventas.reduce((acumulador, venta)=>{
    acumulador = acumulador + venta.cantidad
    return acumulador
  }, 0);

  return totUnidades
}

//--------Acá estoy utilizando el reduce acumulador es el que obtiene el valor, venta es el que recorre el arreglo de ventas para las ventas por ciudad -------------
function ventasPorCiudadM(ventas, ciudad){
  
  let ventCiudad = ventas.reduce((acumulador,venta)=>{
    if (ciudad === venta.ciudad.toLowerCase().trim()) 
      acumulador = acumulador + valorVendido(venta)
    return acumulador
  },0)

  return ventCiudad

}

//---------------------------------------Objeto de ventas por ciudad-----------------------

function totalPorCiudad(ventas, contador){
  const totales = {};

  for (const venta of ventas) {
    registrarOperacion(contador, "visitas");
    const ciudad = venta.ciudad.toLowerCase().trim();

    registrarOperacion(contador, "comparaciones");
    if (!Object.prototype.hasOwnProperty.call(totales, ciudad)) {
      totales[ciudad] = 0;
    }

    totales[ciudad] += valorVendido(venta);
  }

  return totales;
}

function primeraVenta(ventas, contador) {
  registrarOperacion(contador, "comparaciones");
  if (ventas.length === 0) return null;

  registrarOperacion(contador, "visitas");
  return ventas[0];
}

function clientesRecurrentes(ventas) {
  const recurrentes = [];

  for (const venta of ventas) {
    let apariciones = 0;

    for (const otraVenta of ventas) {
      if (venta.cliente === otraVenta.cliente) {
        apariciones++;
      }
    }

    if (apariciones > 1 && !recurrentes.includes(venta.cliente)) {
      recurrentes.push(venta.cliente);
    }
  }

  return recurrentes;
}

function clientesRecurrentesSet(ventas) {
  const vistos = new Set();
  const recurrentes = new Set();

  for (const venta of ventas) {
    if (vistos.has(venta.cliente)) {
      recurrentes.add(venta.cliente);
    } else {
      vistos.add(venta.cliente);
    }
  }

  return [...recurrentes];
}

function comprasPorCliente(ventas) {
  const compras = new Map();

  for (const venta of ventas) {
    const cliente = venta.cliente;
    compras.set(cliente, (compras.get(cliente) ?? 0) + 1);
  }

  return [...compras]
    .filter(([, cantidad]) => cantidad > 1)
    .map(([cliente]) => cliente);
}

function comboRegaloFuerzaBruta(catalogo, valor) {
  for (let i = 0; i < catalogo.length; i++) {
    for (let j = i + 1; j < catalogo.length; j++) {
      const primero = catalogo[i];
      const segundo = catalogo[j];

      if (
        primero.producto !== segundo.producto &&
        primero.precio + segundo.precio === valor
      ) {
        return [primero.producto, segundo.producto];
      }
    }
  }

  return null;
}

function comboRegalo(catalogo, valor) {
  const productosPorPrecio = new Map();

  for (const producto of catalogo) {
    const complemento = valor - producto.precio;
    const candidatos = productosPorPrecio.get(complemento) ?? [];
    const pareja = candidatos.find(
      (candidato) => candidato.producto !== producto.producto
    );

    if (pareja) {
      return [pareja.producto, producto.producto];
    }

    const vistosPorPrecio = productosPorPrecio.get(producto.precio) ?? [];
    if (
      vistosPorPrecio.length < 2 &&
      !vistosPorPrecio.some((visto) => visto.producto === producto.producto)
    ) {
      vistosPorPrecio.push(producto);
      productosPorPrecio.set(producto.precio, vistosPorPrecio);
    }
  }

  return null;
}

function productoEstrellaPorCiudad(ventas) {
  const frecuenciasPorCiudad = new Map();

  for (const venta of ventas) {
    const ciudad = venta.ciudad.trim().toLowerCase();
    let frecuenciasPorProducto = frecuenciasPorCiudad.get(ciudad);

    if (!frecuenciasPorProducto) {
      frecuenciasPorProducto = new Map();
      frecuenciasPorCiudad.set(ciudad, frecuenciasPorProducto);
    }

    frecuenciasPorProducto.set(
      venta.producto,
      (frecuenciasPorProducto.get(venta.producto) ?? 0) + 1
    );
  }

  const estrellas = new Map();

  for (const [ciudad, frecuenciasPorProducto] of frecuenciasPorCiudad) {
    let productoEstrella = null;
    let frecuenciaMaxima = 0;

    for (const [producto, frecuencia] of frecuenciasPorProducto) {
      if (frecuencia > frecuenciaMaxima) {
        productoEstrella = producto;
        frecuenciaMaxima = frecuencia;
      }
    }

    estrellas.set(ciudad, productoEstrella);
  }

  return estrellas;
}

function primerClienteUnico(ventas) {
  const comprasPorCliente = new Map();

  for (const venta of ventas) {
    comprasPorCliente.set(
      venta.cliente,
      (comprasPorCliente.get(venta.cliente) ?? 0) + 1
    );
  }

  for (const venta of ventas) {
    if (comprasPorCliente.get(venta.cliente) === 1) {
      return venta.cliente;
    }
  }

  return null;
}

function validarVentana(dias, k) {
  if (!Array.isArray(dias) || !Number.isInteger(k) || k < 1 || k > dias.length) {
    throw new RangeError("k debe ser un entero entre 1 y la cantidad de días");
  }
}

function mejorSemanaBruta(dias, k) {
  validarVentana(dias, k);

  let mejorTotal = -Infinity;
  let mejorInicio = 0;

  for (let inicio = 0; inicio <= dias.length - k; inicio++) {
    let total = 0;

    for (let dia = inicio; dia < inicio + k; dia++) {
      total += dias[dia];
    }

    if (total > mejorTotal) {
      mejorTotal = total;
      mejorInicio = inicio;
    }
  }

  return { total: mejorTotal, diaInicio: mejorInicio + 1 };
}

function mejorSemana(dias, k) {
  validarVentana(dias, k);

  let totalVentana = 0;
  for (let dia = 0; dia < k; dia++) {
    totalVentana += dias[dia];
  }

  let mejorTotal = totalVentana;
  let mejorInicio = 0;

  for (let dia = k; dia < dias.length; dia++) {
    totalVentana += dias[dia] - dias[dia - k];

    if (totalVentana > mejorTotal) {
      mejorTotal = totalVentana;
      mejorInicio = dia - k + 1;
    }
  }

  return { total: mejorTotal, diaInicio: mejorInicio + 1 };
}

function parMasCercano(precios, presupuesto) {
  const ordenados = [...precios].sort((a, b) => a.precio - b.precio);
  let izquierda = 0;
  let derecha = ordenados.length - 1;
  let mejorTotal = -Infinity;
  let mejorPar = null;

  while (izquierda < derecha) {
    const primero = ordenados[izquierda];
    const segundo = ordenados[derecha];
    const total = primero.precio + segundo.precio;

    if (total <= presupuesto) {
      if (total > mejorTotal) {
        mejorTotal = total;
        mejorPar = [primero.producto, segundo.producto];
      }
      izquierda++;
    } else {
      derecha--;
    }
  }

  return mejorPar ? { productos: mejorPar, total: mejorTotal } : null;
}

//--------------------------------------- Unidades por producto --------------------------

function unidadesPorProduct(ventas){
  let producto = ventas.reduce((objeto,venta)=>{
    if(!objeto[venta.producto])
      objeto[venta.producto] = 0
    objeto[venta.producto] = objeto[venta.producto] + venta.cantidad
    return objeto
  },{})

  return producto
}

//------------------------ Top de los productos, recorro el arreglo y creo otro arreglo donde arroja en cada posicion el producto y lo vendido
//------------------------ con el object.entries introduzco ese arreglo y decido que quiero hacer con el, como por ejemplo el .sort = lo arregla
//------------------------ de mayor a menor, el .slice = corta el arreglo desde una posición inicial que desees, hasta una posición final que quieras
//------------------------ y el .map solo selecciona algo en especifico y como lo quieres obtener de ese mismo arreglo.

function topProductosPorValor(ventas,k){

  const topProductos = ventas.reduce((objeto, productos)=>{
    if (!objeto[productos.producto])
      objeto[productos.producto] = 0
    objeto[productos.producto] += valorVendido(productos);
    return objeto
  }, {});

  return Object.entries(topProductos)
    .sort((a,b)=> b[1]- a[1])
    .slice(0, k)
    .map(([producto]) => (producto))

}

function ventasValidas(ventas){
  
  const ventasValidas = ventas.filter((ventas) => ventas.cantidad > 0)

  return ventasValidas
}

function resumenVentas(ventas) {
  return ventasValidas(ventas).map((venta) => ({
    id: venta.id,
    producto: venta.producto,
    ciudad: venta.ciudad.toLowerCase(),
    total: valorVendido(venta),
  }));

}

function ventasDelDia(ventas, fecha){
  const ventasDia = ventas.reduce((acumulador, venta)=>{
    if (venta.fecha === fecha)
      acumulador += valorVendido(venta)
    return acumulador

  },0)
  
  return ventasDia
}

//
// console.log(unidadProduct(ventas))
// console.log(totalPorCiudad(ventas))
// console.log("El total vendido con el reduce es: " + totalVendidoM(ventas))
// console.log("El total de unidades con el reduce es: " + unidadesVendidasM(ventas))
//  console.log("El total vendido por ciudad con el reduce es: " + ventasPorCiudadM(ventas, "medellín"))
//   console.log(topProductosPorValor(ventas,3))


//-------------------- Exportación de los codigos-----------------------




module.exports = {
  valorVendido,
  totalVendido,
  unidadesVendidas,
  ventasPorCiudad,
  totalCiudadCadena,
  totalCiudadUnaPasada,
  ventaMayor,
  promedio,
  totalVendidoM,
  ventasPorCiudadM,
  unidadesVendidasM,
  totalPorCiudad,
  unidadesPorProduct,
  topProductosPorValor,
  ventasValidas,
  resumenVentas,
  ventasDelDia,
  primeraVenta,
  clientesRecurrentes,
  clientesRecurrentesSet,
  comprasPorCliente,
  comboRegaloFuerzaBruta,
  comboRegalo,
  productoEstrellaPorCiudad,
  primerClienteUnico,
  mejorSemanaBruta,
  mejorSemana,
  parMasCercano
};