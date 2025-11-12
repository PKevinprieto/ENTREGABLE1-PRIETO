let gastos = [];

function agregarGasto() {
    let descripcion = prompt("Ingrese la descripción del gasto:");
    let monto = parseFloat(prompt("Ingrese el monto del gasto:"));

    if (!isNaN(monto) && monto > 0) {
        gastos.push({ descripcion, monto });
        alert(`Gasto agregado: ${descripcion} - $${monto}`);
    } else {
        alert("Monto inválido. Intente nuevamente.");
    }
}

function mostrarGastos() {
    console.log("Listado de gastos:");
    for (let i = 0; i < gastos.length; i++) {
        console.log(`${i + 1}. ${gastos[i].descripcion} - $${gastos[i].monto}`);
    }
}


const calcularTotal = () => {
    let total = 0;
    for (let i = 0; i < gastos.length; i++) {
        total += gastos[i].monto;
    }
    return total;
};


alert("Bienvenido al simulador de gastos personales");

let continuar = true;

while (continuar) {
    let opcion = prompt("Elija una opción:\n1. Agregar gasto\n2. Ver gastos\n3. Calcular total\n4. Salir");

    switch (opcion) {
        case "1":
            agregarGasto();
            break;
        case "2":
            mostrarGastos();
            break;
        case "3":
            let total = calcularTotal();
            alert(`El total gastado es: $${total}`);
            break;
        case "4":
            let confirmarSalida = confirm("¿Seguro que desea salir del simulador?");
            if (confirmarSalida) {
                continuar = false;
                alert("Gracias por usar el simulador. ¡Hasta pronto!");
            }
            break;
        default:
            alert("Opción inválida. Intente de nuevo.");
    }
}
