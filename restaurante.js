const prompt = require("prompt-sync")();

const menu = [
    {
        nombre: "Carne",
        precio: 38000,
        categoria: "Fuerte",
        disponible: true
    },

    {
        nombre: "Pechuga",
        precio: 25000,
        categoria: "Fuerte",
        disponible: true
    },

    {
        nombre: "Limonada",
        precio: 7000,
        categoria: "Bebida",
        disponible: true
    },

    {
        nombre: "Cheesecake",
        precio: 7000,
        categoria: "Postre",
        disponible: false
    }
];


// !RETO 1

function mostrarMenu(menu) {

    console.log("MENU");

    for (let i = 0; i < menu.length; i++) {

        console.log(
            menu[i].nombre +
            " - $" +
            menu[i].precio +
            " - " +
            menu[i].categoria +
            " - Disponible: " +
            menu[i].disponible
        );

    }

}

mostrarMenu(menu);


// !RETO 2


function soloDisponibles(menu) {

    let disponibles = [];

    for (let i = 0; i < menu.length; i++) {

        if (menu[i].disponible == true) {

            disponibles.push(menu[i]);

        }

    }

    return disponibles;

}

console.log("\nPLATOS DISPONIBLES");

let menuDisponible = soloDisponibles(menu);

mostrarMenu(menuDisponible);


// !RETO 3


let pedido = [];

pedido.push(menu[0]);
pedido.push(menu[1]);
pedido.push(menu[2]);

console.log("\nPEDIDO INICIAL");

for (let i = 0; i < pedido.length; i++) {

    console.log(pedido[i].nombre);

}

let eliminado = pedido.pop();

console.log("\nPlato eliminado:");

console.log(eliminado.nombre);

console.log("\nPedido actual:");

for (let i = 0; i < pedido.length; i++) {

    console.log(pedido[i].nombre);

}


// !RETO 4


function calcularCuenta(pedido) {

    let subtotal = 0;

    for (let i = 0; i < pedido.length; i++) {

        subtotal += pedido[i].precio;

    }

    let iva = subtotal * 0.19;

    let total = subtotal + iva;

    return total;

}

let totalCuenta = calcularCuenta(pedido);

console.log("\nTOTAL CON IVA");

console.log("$" + totalCuenta);


//!RETO 5


console.log("\n===== REALIZAR PEDIDO =====");

for (let i = 0; i < menu.length; i++) {

    console.log(
        i +
        ". " +
        menu[i].nombre +
        " ($" +
        menu[i].precio +
        ")"
    );

}

let opcion = Number(prompt("Seleccione el número del plato: "));

if (opcion >= 0 && opcion < menu.length) {

    pedido.push(menu[opcion]);

    console.log("Plato agregado correctamente.");

} else {

    console.log("Opción inválida.");

}

console.log("\nPEDIDO FINAL");

for (let i = 0; i < pedido.length; i++) {

    console.log(pedido[i].nombre);

}

let totalFinal = calcularCuenta(pedido);

console.log("\nTOTAL A PAGAR");

console.log("$" + totalFinal);