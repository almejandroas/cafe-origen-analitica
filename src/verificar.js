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
  unidadesVendidasM,
  clientesRecurrentes } = require("./analitica")

    //------------------------Verificación del total ventas con reduce y con for-----------------------
    let veriTotVendido = (totalVendido(ventas)=== totalVendidoM(ventas))? "Ok" : "Diferente" ;

    //------------------------Verificación de las unidades vendidas con reduce y con for-----------------------
    let veriUnidades = (unidadesVendidas(ventas)=== unidadesVendidasM(ventas))? "Ok" : "Diferente" ;

    //------------------------Verificación del total ventas con reduce y con for-----------------------
    let veriVentCiudad = (ventasPorCiudad(ventas, "medellín") === ventasPorCiudadM(ventas, "medellín"))? "Ok" : "Diferente" ;

    console.log(veriTotVendido)
    console.log(veriUnidades)
    console.log(veriVentCiudad)

    const clientesEsperados = ["C01", "C02", "C03"];
    const clientesObtenidos = clientesRecurrentes(ventas);
    const veriClientes = JSON.stringify(clientesObtenidos) === JSON.stringify(clientesEsperados)
      ? "Ok"
      : "Diferente";

    console.log("Clientes recurrentes:", clientesObtenidos);
    console.log("Verificación clientes recurrentes:", veriClientes);

