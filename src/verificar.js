const ventas = require("./datos");

const{
    valorVendido,
  totalVendido,
  unidadesVendidas,
  ventasPorCiudad,
  ventaMayor,
  promedio,
  totalVendidoM,
  ventasPorCiudadM,
  unidadesVendidasM } = require("./analitica")

    //------------------------Verificación del total ventas con reduce y con for-----------------------
    let veriTotVendido = (totalVendido(ventas)=== totalVendidoM(ventas))? "Ok" : "Diferente" ;

    //------------------------Verificación de las unidades vendidas con reduce y con for-----------------------
    let veriUnidades = (unidadesVendidas(ventas)=== unidadesVendidasM(ventas))? "Ok" : "Diferente" ;

    //------------------------Verificación del total ventas con reduce y con for-----------------------
    let veriVentCiudad = (ventasPorCiudad(ventas, "medellín") === ventasPorCiudadM(ventas, "medellín"))? "Ok" : "Diferente" ;

    console.log(veriTotVendido)
    console.log(veriUnidades)
    console.log(veriVentCiudad)

