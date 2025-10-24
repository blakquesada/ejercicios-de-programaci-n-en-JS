const prompt = require("prompt-sync")();
const inventario = [];

function agregarProducto() {
  const codigo = prompt("Ingrese el codigo producto: ");
  const nombre = prompt("Ingrese el nombre del producto: ");
  const precio = parseFloat(prompt("Ingrese el precio del producto:"));
  const stock = parseInt(prompt("Ingrese el inventario disponible disponible: "));

  if (isNaN(precio) || precio <= 0 || isNaN(stock) || stock < 0) {
    console.log(" Precio y stock deben ser números positivos");
    return;
  }

  const estado = stock > 0 ? "hay" : "no hay";

  const nuevoProducto = { codigo, nombre, precio, stock, estado };
  inventario.push(nuevoProducto);
  console.log(` Producto "${nombre}" se agrego`);
}
function actualizarStock() {
  const codigoBuscado = prompt("Ingrese el código del producto para actualizar: ");
  const producto = inventario.find(p => p.codigo === codigoBuscado);

  if (!producto) {
    console.log(" no se encontro producto");
    return;
  }
  const nuevoStock = parseInt(prompt("Ingrese el nuevo stock: "));
  if (isNaN(nuevoStock) || nuevoStock < 0) {
    console.log(" inventario invalido");
    return;
  }
  producto.stock = nuevoStock;
  producto.estado = nuevoStock > 0 ? "hay" : "no hay";
  console.log(` inventario actualizado para "${producto.nombre}"`);
}

function listarProductos() {
  if (inventario.length === 0) {
    console.log(" No hay productos en el inventario.");
    return;
  }
  const ordenados = [...inventario].sort((a, b) => a.nombre.localeCompare(b.nombre));
  console.log("\n Lista de productos:");
  ordenados.forEach((p, i) => {
    console.log(`${i + 1}. Código: ${p.codigo}, Nombre: ${p.nombre}, Precio: $${p.precio}, Stock: ${p.stock}, Estado: ${p.estado}`);
  });
}
let opcion;
do{
  console.log(" Menú de Inventario:");
  console.log("1, agregar producto");
  console.log("2,actualizarinventario");
  console.log("3, agregar produnto");
  console.log("4, salit");
opcion = prompt("Seleccione una opción: ");

switch(opcion){
  case "1":
    agregarProducto();
    break;
  case "2":
    actualizarStock();
    break;
  case "3":
    listarProductos();
    break;
  case "4":
    console.log(" Salir del programa.");
    break;
  default:
    console.log(" Opción no valida");

}
console.log();
}while(opcion !== "4");

