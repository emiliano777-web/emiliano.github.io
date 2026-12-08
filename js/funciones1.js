// obtener elementos del HTML

const formularioregistro = document.getElementById("formregistro");
const listaregistros = document.getElementById("listaregistros");
const mensaje = document.getElementById("mensaje");

// arreglo para guardar las computadoras
let computadoras = [];


formularioregistro.addEventListener("submit", function(event) {

    event.preventDefault();

    let numero = document.getElementById("numero").value;
    let ip = document.getElementById("ip").value.trim();
    let persona = document.getElementById("persona").value.trim();

    let patronIp = /^(25[0-5]|2[0-4][0-9]|1?[0-9]?[0-9])(\.(25[0-5]|2[0-4][0-9]|1?[0-9]?[0-9])){3}$/;

    if (!patronIp.test(ip)) {
        alert("Ingresa una direccion IP valida");
        return;
    }

    let existe = computadoras.some(function(pc) {
        return pc.numero === numero || pc.ip === ip;
    });

    if (existe) {
        alert("El numero de computadora o la IP ya estan registrados");
        return;
    }

    let computadora = {
        numero: numero,
        ip: ip,
        persona: persona
    };

    computadoras.push(computadora);

    mostrarregistros();

    formularioregistro.reset();

});

function mostrarregistros() {

    listaregistros.innerHTML = "";

    if (computadoras.length === 0) {
        mensaje.style.display = "block";
        return;
    }

    mensaje.style.display = "none";

    computadoras.forEach(function(pc, indice) {

        let fila = document.createElement("tr");

        let celdanumero = document.createElement("td");
        let celdaip = document.createElement("td");
        let celdapersona = document.createElement("td");
        let celdaaccion = document.createElement("td");

        celdanumero.textContent = pc.numero;
        celdaip.textContent = pc.ip;
        celdapersona.textContent = pc.persona;

        let botoneliminar = document.createElement("button");

        botoneliminar.textContent = "Eliminar";
        botoneliminar.className = "btnEliminar";

        botoneliminar.addEventListener("click", function() {
            eliminarregistro(indice);
        });

        celdaaccion.appendChild(botoneliminar);

        fila.appendChild(celdanumero);
        fila.appendChild(celdaip);
        fila.appendChild(celdapersona);
        fila.appendChild(celdaaccion);

        listaregistros.appendChild(fila);

    });

}

function eliminarregistro(indice) {

    let confirmar=confirm("eliminar este registro?");

    if (confirmar) {
        computadoras.splice(indice, 1);
        mostrarregistros();
    }

}