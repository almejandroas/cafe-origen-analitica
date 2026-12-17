const ventas = require("./datos");
const { generarVentas } = require("./generador");
const catalogo = require("./catalogo");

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
  totalCiudadUnaPasada,
  comboRegaloFuerzaBruta,
  comboRegalo,
  productoEstrellaPorCiudad,
  primerClienteUnico } = require("./analitica")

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

    const pruebasRegalo = [
      { valor: 87000, esperado: ["Origen Huila 500 g", "Origen Sierra 500 g"] },
      { valor: 61000, esperado: ["Origen Nariño 250 g", "Taza de cerámica"] },
      { valor: 100000, esperado: null }
    ];

    for (const { valor, esperado } of pruebasRegalo) {
      const resultadoBruto = comboRegaloFuerzaBruta(catalogo, valor);
      const resultadoMap = comboRegalo(catalogo, valor);
      const normalizar = (resultado) =>
        resultado ? [...resultado].sort() : null;
      const resultadoEsperado = esperado ? [...esperado].sort() : null;

      if (
        JSON.stringify(normalizar(resultadoBruto)) !== JSON.stringify(resultadoEsperado) ||
        JSON.stringify(normalizar(resultadoMap)) !== JSON.stringify(resultadoEsperado)
      ) {
        throw new Error(`Combinación de regalo incorrecta para ${valor}`);
      }
    }

    console.log("Combos de regalo por fuerza bruta y Map:", "Ok");

    const estrellasEsperadas = new Map([
      ["medellín", "Origen Huila 500 g"],
      ["bogotá", "Origen Nariño 250 g"],
      ["cali", "Prensa francesa"],
      ["pereira", "Origen Huila 500 g"]
    ]);

    if (
      JSON.stringify([...productoEstrellaPorCiudad(ventas)]) !==
      JSON.stringify([...estrellasEsperadas])
    ) {
      throw new Error("Producto estrella por ciudad incorrecto");
    }

    if (
      primerClienteUnico(ventas) !== "C04" ||
      primerClienteUnico([]) !== null ||
      primerClienteUnico([{ cliente: "C01" }, { cliente: "C01" }]) !== null
    ) {
      throw new Error("La búsqueda del primer cliente único es incorrecta");
    }

    if (productoEstrellaPorCiudad([]).size !== 0) {
      throw new Error("Una entrada vacía debe devolver un Map de estrellas vacío");
    }

    console.log("Producto estrella y primer cliente único:", "Ok");

