let alumnos = [];

let tabla = document.getElementById("tabla");
let busqueda = document.getElementById("busqueda");
let mensaje = document.getElementById("mensaje");

async function cargar() {
    try {
        let respuesta = await fetch("/api/alumnos");
        if (!respuesta.ok) {
            throw new Error("Error al obtener los registros del servidor.");
        }

        alumnos = await respuesta.json();
        mostrar(alumnos);
    } catch (error) {
        console.error(error);
        mensaje.textContent = "No se pudieron cargar los registros.";
    }
}

function mostrar(lista) {
    tabla.innerHTML = "";

    if (!lista || lista.length === 0) {
        mensaje.textContent = "No hay registros encontrados.";
        return;
    }

    lista.forEach(a => {
        let fila = tabla.insertRow();

        // Las celdas deben coincidir exactamente con el orden de las columnas 
        // que definimos en el HTML de consulta (Ficha, Nombre, Apellido Pat, Apellido Mat, Curp, Especialidad, Teléfono, Secundaria)
        [
            a.numero_ficha || "00002",
            a.nombre || "",
            a.apellido_paterno || "",
            a.apellido_materno || "",
            a.curp || "",
            a.especialidad_1 || "",
            a.telefono || "",
            a.secundaria || ""
        ].forEach(d => {
            let celda = fila.insertCell();
            celda.textContent = d;
        });
    });

    mensaje.textContent = "registros encontrados: " + lista.length;
}

busqueda.addEventListener("input", () => {
    let texto = busqueda.value.toLowerCase().trim();

    let filtrados = alumnos.filter(a => {
        let nombreCompleto = `${a.nombre || ""} ${a.apellido_paterno || ""} ${a.apellido_materno || ""}`.toLowerCase();
        let curp = (a.curp || "").toLowerCase();
        let ficha = (a.numero_ficha || "").toLowerCase();

        return nombreCompleto.includes(texto) || curp.includes(texto) || ficha.includes(texto);
    });

    mostrar(filtrados);
});

// Cargar los datos al iniciar la página
cargar();