const prompt = require("prompt-sync")();
const IVA = 0.19;
const Productos = [];

let continuar = true;

while (continuar) {
  let precio;
  do {
    precio = parseFloat(prompt("Ingrese el precio del producto: "));
    if (isNaN(precio) || precio <= 0) {
      console.log("Por favor, ingrese un precio válido mayor que cero.");
    }
  } while (isNaN(precio) || precio <= 0);

  let cantidad;
  do {
    cantidad = parseInt(prompt("Ingrese la cantidad del producto: "));
    if (isNaN(cantidad) || cantidad <= 0) {
      console.log("Por favor, ingrese una cantidad válida mayor que cero.");
    }
  } while (isNaN(cantidad) || cantidad <= 0);

  const totalParcial = precio * cantidad;
  Productos.push({ precio, cantidad, totalParcial });

  const respuesta = prompt("¿Desea agregar otro producto? si o no: ").toLowerCase();
  continuar = respuesta === "s";
}


let subtotal = 0;
console.log(" Resumen de la compra:");
Productos.forEach((p, i) => {
  console.log(`${i + 1}. Precio: $${p.precio}, Cantidad: ${p.cantidad}, Total Parcial: $${p.totalParcial}`);
  subtotal += p.totalParcial;
});

const ivaCalculado = subtotal * IVA;
const totalPagar = subtotal + ivaCalculado;

console.log(`\nSubtotal: $${subtotal.toFixed(2)}`);
console.log(`IVA (19%): $${ivaCalculado.toFixed(2)}`);
console.log(`Total a pagar: $${totalPagar.toFixed(2)}`);
