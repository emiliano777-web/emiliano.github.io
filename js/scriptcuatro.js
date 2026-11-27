document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("emotionForm");
    const resultadoBox = document.getElementById("resultado");

    const resNombre = document.getElementById("resNombre");
    const resEmocion = document.getElementById("resEmocion");
    const resCuerpo = document.getElementById("resCuerpo");
    const resRespeto = document.getElementById("resRespeto");

    form.addEventListener("submit", function(event) {
        // Evita que la página se recargue al enviar el formulario
        event.preventDefault();

        // Capturar los valores de los campos del formulario
        const nombre = document.getElementById("nombre").value;
        const emocion = document.getElementById("emocion").value;
        const expresionCuerpo = document.getElementById("expresionCuerpo").value;
        const respetoRazon = document.getElementById("respetoRazon").value;

        // Mostrar los datos capturados en la consola del navegador (como pide la actividad)
        console.log("--- RESPUESTAS DEL FORMULARIO DE EMOCIONES ---");
        console.log("Nombre del estudiante:", nombre);
        console.log("Emoción seleccionada:", emocion);
        console.log("Expresión corporal:", expresionCuerpo);
        console.log("Razón de respeto:", respetoRazon);

        // Mostrar los datos capturados visualmente en la misma página web
        resNombre.textContent = nombre;
        resEmocion.textContent = emocion;
        resCuerpo.textContent = expresionCuerpo;
        resRespeto.textContent = respetoRazon;

        resultadoBox.style.display = "block";

        // Opcional: limpiar el formulario tras el envío exitoso
        // form.reset();
        
        alert("¡Respuestas enviadas con éxito! Revisa la consola (F12) o al final de la página para ver los resultados.");
    });
});