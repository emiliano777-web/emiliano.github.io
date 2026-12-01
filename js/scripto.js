// Obtener productos guardados
let productos = JSON.parse(localStorage.getItem("inventario")) || [];

// Obtener elementos HTML
const formulario = document.getElementById("formularioProducto");
const tabla = document.getElementById("tablaProductos");

function actualizarResumen() {

    const totalProductos = productos.length;
    const valorInventario = productos.reduce((total, producto) => {
        return total + producto.cantidad * producto.precio;
    }, 0);

    document.getElementById("totalProductos").textContent = totalProductos;
    document.getElementById("valorInventario").textContent =
        `$${valorInventario.toFixed(2)}`;

}

// Mostrar productos f
function mostrarProductos() {

    tabla.innerHTML = "";

    productos.forEach((producto, index) => {

        let total = producto.cantidad * producto.precio;

        tabla.innerHTML += `
            <tr>
                <td>${producto.codigo}</td>
                <td>${producto.nombre}</td>
                <td>${producto.categoria}</td>
                <td>${producto.cantidad}</td>
                <td>$${producto.precio.toFixed(2)}</td>
                <td>$${total.toFixed(2)}</td>
                <td>
                    <button class="btn btn-warning btn-sm"
                        onclick="editarProducto(${index})">
                        Editar
                    </button>

                    <button class="btn btn-danger btn-sm"
                        onclick="eliminarProducto(${index})">
                        Eliminar
                    </button>
                </td>
            </tr>
        `;

    });

    actualizarResumen();

}

// Agregar o actualizar productos
formulario.addEventListener("submit", function(e) {

    e.preventDefault();

    const codigo = document.getElementById("codigo").value.trim();
    const nombre = document.getElementById("nombre").value.trim();
    const categoria = document.getElementById("categoria").value.trim();
    const cantidad = Number(document.getElementById("cantidad").value);
    const precio = Number(document.getElementById("precio").value);

    const producto = {
        codigo: codigo,
        nombre: nombre,
        categoria: categoria,
        cantidad: cantidad,
        precio: precio
    };

    const indice = document.getElementById("indiceEdicion").value;

    // Verificar código repetido
    const codigoRepetido = productos.some((p, i) => {
        return p.codigo.toLowerCase() === codigo.toLowerCase()
            && i !== Number(indice);
    });

    if (codigoRepetido) {
        alert("Este código de producto ya existe.");
        return;
    }

    // Agregar producto
    if (indice === "") {

        productos.push(producto);

        alert("Producto agregado correctamente.");

    } else {

        // Actualizar producto
        productos[indice] = producto;

        alert("Producto actualizado correctamente.");

    }

    guardarDatos();

    formulario.reset();

    document.getElementById("indiceEdicion").value = "";

    document.getElementById("btnGuardar").textContent = "Agregar producto";

    document.getElementById("btnCancelar").hidden = true;

    mostrarProductos();

});

// Editar producto
function editarProducto(index) {

    const producto = productos[index];

    document.getElementById("codigo").value = producto.codigo;
    document.getElementById("nombre").value = producto.nombre;
    document.getElementById("categoria").value = producto.categoria;
    document.getElementById("cantidad").value = producto.cantidad;
    document.getElementById("precio").value = producto.precio;

    document.getElementById("indiceEdicion").value = index;

    document.getElementById("btnGuardar").textContent = "Actualizar producto";

    document.getElementById("btnCancelar").hidden = false;

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}

// Cancelar edición
document.getElementById("btnCancelar").addEventListener("click", function() {

    formulario.reset();

    document.getElementById("indiceEdicion").value = "";

    document.getElementById("btnGuardar").textContent = "Agregar producto";

    this.hidden = true;

});

// Eliminar producto
function eliminarProducto(index) {

    if (confirm("¿Estás seguro de eliminar este producto?")) {

        productos.splice(index, 1);

        guardarDatos();

        mostrarProductos();

    }

}

// Guardar datos en localStorage
function guardarDatos() {

    localStorage.setItem("inventario", JSON.stringify(productos));

}

// Mostrar productos al iniciar
mostrarProductos();