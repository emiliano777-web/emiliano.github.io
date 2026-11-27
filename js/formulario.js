document.addEventListener("DOMContentLoaded", () => {
    const tabla = document.getElementById("tabla");
    const inputBusqueda = document.getElementById("busqueda");
    const mensaje = document.getElementById("mensaje");
    
    let alumnosOriginales = [];

    // Función para obtener los alumnos del servidor (Backend / API)
    async function cargarAlumnos() {
        try {
            mensaje.textContent = "Cargando registros...";
            
            let respuesta = await fetch("/api/alumnos"); // Asegúrate de tener tu ruta GET en el backend
            if (!respuesta.ok) {
                throw new Error("No se pudo conectar con el servidor para obtener los registros.");
            }

            alumnosOriginales = await respuesta.json();
            mostrarAlumnos(alumnosOriginales);
            mensaje.textContent = "";
        } catch (error) {
            console.error("Error al cargar registros:", error);
            mensaje.textContent = "Error al cargar los registros. Verifica que el servidor esté activo.";
        }
    }

    // Función para pintar los datos en la tabla HTML
    function mostrarAlumnos(alumnos) {
        tabla.innerHTML = ""; // Limpiar la tabla antes de rellenar

        if (!alumnos || alumnos.length === 0) {
            mensaje.textContent = "No hay alumnos registrados todavía.";
            return;
        }

        mensaje.textContent = "";
        alumnos.forEach(alumno => {
            let fila = document.createElement("tr");

            fila.innerHTML = `
                <td>${alumno.numero_ficha || '00002'}</td>
                <td>${alumno.nombre || ''}</td>
                <td>${alumno.apellido_paterno || ''}</td>
                <td>${alumno.apellido_materno || ''}</td>
                <td>${alumno.curp || ''}</td>
                <td>${alumno.especialidad_1 || ''}</td>
                <td>${alumno.telefono || ''}</td>
                <td>${alumno.secundaria || ''}</td>
            `;

            tabla.appendChild(fila);
        });
    }

    // Filtro de búsqueda en tiempo real
    inputBusqueda.addEventListener("input", (e) => {
        let texto = e.target.value.toLowerCase().trim();

        let filtrados = alumnosOriginales.filter(alumno => {
            let nombreCompleto = `${alumno.nombre || ''} ${alumno.apellido_paterno || ''} ${alumno.apellido_materno || ''}`.toLowerCase();
            let curp = (alumno.curp || "").toLowerCase();
            let ficha = (alumno.numero_ficha || "").toLowerCase();

            return nombreCompleto.includes(texto) || curp.includes(texto) || ficha.includes(texto);
        });

        mostrarAlumnos(filtrados);
    });

    // Cargar los registros al abrir la página
    cargarAlumnos();
});