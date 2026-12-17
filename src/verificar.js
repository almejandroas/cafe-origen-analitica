const ventas = require("./datos");
const { generarVentas } = require("./generador");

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
  clientesRecurrentes,
  clientesRecurrentesSet,
  comprasPorCliente,
  totalCiudadCadena,
  totalCiudadUnaPasada } = require("./analitica")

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

    function comprobarVersionesClientes(ventasPrueba, etiqueta, esperados) {
      const versiones = [
        clientesRecurrentes(ventasPrueba),
        clientesRecurrentesSet(ventasPrueba),
        comprasPorCliente(ventasPrueba)
      ].map((clientes) => [...clientes].sort());

      const resultadosCoinciden = versiones.every(
        (clientes) => JSON.stringify(clientes) === JSON.stringify(versiones[0])
      );
      const resultadoEsperado = !esperados ||
        JSON.stringify(versiones[0]) === JSON.stringify([...esperados].sort());

      if (!resultadosCoinciden || !resultadoEsperado) {
        throw new Error(`Las versiones de clientes recurrentes no coinciden: ${etiqueta}`);
      }

      console.log(`Tres versiones de clientes recurrentes (${etiqueta}):`, "Ok");
    }

    comprobarVersionesClientes(ventas, "Día 1", clientesEsperados);
    comprobarVersionesClientes(generarVentas(5000), "5.000 ventas");
    comprobarVersionesClientes([], "arreglo vacío", []);
    comprobarVersionesClientes([{ cliente: "C01" }], "una compra", []);
    comprobarVersionesClientes(
      [{ cliente: "C01" }, { cliente: "C01" }, { cliente: "C01" }],
      "un cliente repetido",
      ["C01"]
    );
    comprobarVersionesClientes(
      [{ cliente: "C01" }, { cliente: "C02" }, { cliente: "C03" }],
      "todos únicos",
      []
    );

    const ventasGeneradas = generarVentas(10000);
    const ciudadesPrueba = ["Medellín", "Bogotá", "Cali", "Pereira"];
    const totalesCoinciden = ciudadesPrueba.every((ciudad) =>
      totalCiudadCadena(ventasGeneradas, ciudad) ===
      totalCiudadUnaPasada(ventasGeneradas, ciudad)
    );

    if (!totalesCoinciden) {
      throw new Error("Las versiones de totalCiudad no coinciden con 10.000 ventas");
    }

    console.log("Versiones de totalCiudad con 10.000 ventas:", "Ok");

