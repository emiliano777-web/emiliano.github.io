const boton = document.getElementById("miFormulario");
const resultado = document.getElementById("resultado");

boton.addEventListener("submit", function (event) {
    event.preventDefault();

    const producto=document.getElementById("producto").value;
    const precio = parseFloat(document.getElementById("precio").value);
    const cantidad = parseFloat(document.getElementById("cantidad").value);
    const subtotal = precio * cantidad;

    let descuento;

    if (subtotal < 500) {
        descuento = 0;
    } else if (subtotal < 1000) {
        descuento = subtotal * 0.10;
    } else {
        descuento = subtotal * 0.15;
    }

    // Calcular total
    const total = subtotal - descuento;

    // Mostrar resultado
    resultado.innerHTML = `
        <h3>Resultado</h3>

        <p>Producto: ${producto}</p>

        <p>Precio: $${precio.toFixed(2)}</p>

        <p>Cantidad: ${cantidad}</p>

        <p>Subtotal: $${subtotal.toFixed(2)}</p>

        <p>Descuento: $${descuento.toFixed(2)}</p>

        <p>
            <strong>
                Total a pagar: $${total.toFixed(2)}
            </strong>
        </p>
    `;
});