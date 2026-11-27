// Variable global para almacenar el nombre activo
let nombreUsuarioActual = "";
let rutina = [];
let progreso = [];

// Al cargar cualquier página, recuperamos la información guardada
window.onload = function() {
    let nombreGuardado = localStorage.getItem("fitTrack_nombre");
    let rutinaGuardada = localStorage.getItem("fitTrack_rutina");
    let progresoGuardado = localStorage.getItem("fitTrack_progreso");

    console.log("=== CARGANDO PÁGINA DE FITTRACK ===");

    if (nombreGuardado) {
        nombreUsuarioActual = nombreGuardado;
        
        // Si estamos en el inicio, rellenamos el input y saludamos
        let inputNombre = document.getElementById("nombreUsuario");
        if (inputNombre) {
            inputNombre.value = nombreUsuarioActual;
            document.getElementById("saludoPersonalizado").innerHTML = `👋 ¡Hola, ${nombreUsuarioActual}! Qué bueno verte de nuevo.`;
        }

        let headerSub = document.querySelector("header p");
        if (headerSub) {
            headerSub.textContent = `Rutina y progreso de ${nombreUsuarioActual}`;
        }
        console.log("Nombre recuperado:", nombreUsuarioActual);
    }

    if (rutinaGuardada) {
        rutina = JSON.parse(rutinaGuardada);
        // Si estamos en la página de rutina, la mostramos
        if (document.getElementById("listaRutina")) {
            mostrarRutina();
        }
        console.log("Rutina recuperada:", rutina);
    }

    if (progresoGuardado) {
        progreso = JSON.parse(progresoGuardado);
        // Si estamos en la página de progreso, lo mostramos
        if (document.getElementById("registroProgreso")) {
            mostrarProgreso();
        }
        console.log("Progreso recuperado:", progreso);
    }
};

// Guardar y mostrar el nombre del usuario (Se usa en index.html)
function guardarNombre() {
    let nombreInput = document.getElementById("nombreUsuario").value.trim();
    let saludo = document.getElementById("saludoPersonalizado");

    if (nombreInput === "") {
        alert("Por favor, ingresa tu nombre.");
        return;
    }

    nombreUsuarioActual = nombreInput;
    localStorage.setItem("fitTrack_nombre", nombreUsuarioActual);

    saludo.innerHTML = `👋 ¡Hola, ${nombreUsuarioActual}! Qué bueno verte entrenando hoy.`;
    document.querySelector("header p").textContent = `Rutina y progreso de ${nombreUsuarioActual}`;

    console.log("👤 Nombre guardado exitosamente:", nombreUsuarioActual);
}

// Mensaje de bienvenida (Se usa en index.html)
function mostrarMensaje() {
    let prefijo = nombreUsuarioActual !== "" ? `¡Vamos ${nombreUsuarioActual}! ` : "¡Vamos! ";
    let campoMensaje = document.getElementById("mensaje");
    if (campoMensaje) {
        campoMensaje.textContent = prefijo + "Es momento de comenzar tu entrenamiento 💪";
    }
    
    console.log("📢 Botón 'Comenzar entrenamiento' presionado por:", nombreUsuarioActual || "Anónimo");
}

// Agregar ejercicio (Se usa en rutina.html)
function agregarEjercicio() {
    if (nombreUsuarioActual === "") {
        alert("Por favor, primero ve a la página de 'Inicio' e ingresa tu nombre.");
        return;
    }

    let dia = document.getElementById("dia").value;
    let ejercicio = document.getElementById("ejercicio").value;
    let series = document.getElementById("series").value;
    let repeticiones = document.getElementById("repeticiones").value;

    if (ejercicio === "" || series === "" || repeticiones === "") {
        alert("Completa todos los campos.");
        return;
    }

    let nuevoEjercicio = {
        usuario: nombreUsuarioActual,
        dia: dia,
        ejercicio: ejercicio,
        series: series,
        repeticiones: repeticiones,
        completado: false
    };

    rutina.push(nuevoEjercicio);
    localStorage.setItem("fitTrack_rutina", JSON.stringify(rutina));

    mostrarRutina();

    document.getElementById("ejercicio").value = "";
    document.getElementById("series").value = "";
    document.getElementById("repeticiones").value = "";

    console.log("🏋️ Nuevo ejercicio agregado:", nuevoEjercicio);
    console.log("📋 Lista actual de rutina:", rutina);
}

// Mostrar rutina en rutina.html
function mostrarRutina() {
    let lista = document.getElementById("listaRutina");
    if (!lista) return; // Si no estamos en la página de rutina, no hace nada

    lista.innerHTML = "";

    if (rutina.length === 0) {
        lista.innerHTML = "<p>Aún no has agregado ejercicios.</p>";
        return;
    }

    rutina.forEach(function(item, indice) {
        let div = document.createElement("div");
        div.className = "ejercicio";
        if (item.completado) {
            div.classList.add("completado");
        }
        div.innerHTML = `
            <h4>${item.dia} - ${item.ejercicio} <small style="font-weight: normal; font-size: 0.8em; color: #666;">(Atleta: ${item.usuario})</small></h4>
            <p>
                Series: ${item.series} |
                Repeticiones: ${item.repeticiones}
            </p>
            <button onclick="completarEjercicio(${indice})">
                ${item.completado ? "Completado ✓" : "Marcar como completado"}
            </button>
        `;
        lista.appendChild(div);
    });
}

// Marcar ejercicio como completado
function completarEjercicio(indice) {
    rutina[indice].completado = !rutina[indice].completado;
    localStorage.setItem("fitTrack_rutina", JSON.stringify(rutina));
    mostrarRutina();

    console.log(`✅ Estado del ejercicio [Índice ${indice}] actualizado:`, rutina[indice]);
}

// Registrar progreso (Se usa en progreso.html)
function registrarProgreso() {
    if (nombreUsuarioActual === "") {
        alert("Por favor, primero ve a la página de 'Inicio' e ingresa tu nombre.");
        return;
    }

    let peso = document.getElementById("peso").value;
    let fecha = document.getElementById("fecha").value;

    if (peso === "" || fecha === "") {
        alert("Completa el peso y la fecha.");
        return;
    }

    let nuevoRegistro = {
        usuario: nombreUsuarioActual,
        peso: peso,
        fecha: fecha
    };

    progreso.push(nuevoRegistro);
    localStorage.setItem("fitTrack_progreso", JSON.stringify(progreso));

    mostrarProgreso();

    document.getElementById("peso").value = "";
    document.getElementById("fecha").value = "";

    console.log("📈 Nuevo registro de progreso guardado:", nuevoRegistro);
    console.log("📊 Historial completo de progreso:", progreso);
}

// Mostrar progreso en progreso.html
function mostrarProgreso() {
    let registro = document.getElementById("registroProgreso");
    if (!registro) return; // Si no estamos en la página de progreso, no hace nada

    registro.innerHTML = "";

    if (progreso.length === 0) {
        registro.innerHTML = "<p>Aún no tienes registros.</p>";
        return;
    }

    progreso.forEach(function(item) {
        let div = document.createElement("div");
        div.className = "registro";
        div.innerHTML = `
            <strong>Atleta:</strong> ${item.usuario} <br>
            <strong>Fecha:</strong> ${item.fecha} <br>
            <strong>Peso utilizado:</strong> ${item.peso} kg
        `;
        registro.appendChild(div);
    });
}