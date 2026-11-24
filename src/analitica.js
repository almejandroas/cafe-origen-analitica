const ventas = require("./datos");
//---------------------------------- Mini Reto 2--------------------

//----------------- fUNCION PARA ENCONTRAR VALORVENDIDO SOLO POR UNIDAD----------

function valorVendido (venta){
    return venta.cantidad * venta.precio;
}

//------------------------ TOTAL VENDIDO LLAMANDO LA FUNCION VALORVENDIDO------------------

function totalVendido(ventas){
  let tot = 0;

  for(const total of ventas){

    tot = tot + valorVendido(total)
  }
  return tot;
}

//-----------FUNCIÓN PARA DEVOLVER LAS UNIDADES QUE SE VENDIERON----------

function unidadesVendidas(ventas){
  let acum = 0;

  for(const venta of ventas)
    acum = acum + venta.cantidad

  return acum;
}

//-----------Vamos a encontrar la venta mayor de todo el arreglo------------------

function ventaMayor(ventas){
  let vMayor;

  let cantMayor = valorVendido(ventas[0]);

  for (const i of ventas){
    if (cantMayor < valorVendido(i)){
      vMayor = i;
      cantMayor = valorVendido(i);
    }
  }

  return vMayor;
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

function totalPorCiudad(ventas){
  let Ciudades = ventas.reduce((objeto, venta)=>{
    let minus = venta.ciudad.toLowerCase().trim()
    if(!objeto[minus])
      objeto[minus] = 0;
    objeto[minus] = objeto[minus] + valorVendido(venta)
    return objeto
  },{})

  return Ciudades;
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
  ventasDelDia
};