let continuar;
let stock = 10;
let totalAcumulado = 0;
const precio = 18500;

do {
    const cantidad = parseInt(
        prompt("Ingrese la cantidad que desea comprar")
    );


if (cantidad <= 0) {
    alert("La cantidad ingresada no es valida");
} else if (cantidad <= stock) {

    const precioTotal = precio * cantidad;
    totalAcumulado = totalAcumulado + precioTotal;
    stock = stock - cantidad;

    console.log("Cantidad comprada: " + cantidad );
    console.log("Total de la compra: $" + precioTotal);
    console.log("Total acumulado: $ " + totalAcumulado);
    console.log("Stock restante: " + stock);

    alert(
        "Compra realizada" +
        "\nTotal: $" + precioTotal +
        "\nTotal Acumulado: $" + totalAcumulado +
        "\nStock restante: " + stock
    );

} else {
    alert("No hay suficiente stock");
}

continuar = prompt("¿Desea realizar otra compra? EScriba si o no");
} while (continuar === "si");
alert(
    "Gracias por su compra" +
    "\nTotal final: $" + totalAcumulado
);