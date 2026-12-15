const { createApp, nextTick } = Vue;

createApp({
    data() {
        return {
            alumnos: [],
            nuevo: {
                nombre: ""
            },
            buscar: "",
            mensaje: "",
            alumnoqr: null,
            scanner: null,
            procesando: false,
            disponible: false,
            cargando: true,
            guardando: false,
            sincronizando: false,
            intervaloSincronizacion: null
        };
    },

    computed: {
        alumnosfiltrados() {
            const busqueda = this.buscar.toLowerCase();
            return this.alumnos.filter(alumno =>
                alumno.nombre.toLowerCase().includes(busqueda)
            );
        },

        estadoSincronizacion() {
            if (!this.tieneAppsScript()) {
                return "Abre esta aplicación desde el enlace de Google Apps Script para sincronizar.";
            }
            if (this.cargando) {
                return "Conectando con Google Sheets...";
            }
            if (!this.disponible) {
                return "Sin conexión con Google Sheets. Comprueba el acceso de tu cuenta.";
            }
            return "Sincronizado con Google Sheets. Actualización automática cada 15 segundos.";
        }
    },

    methods: {
        tieneAppsScript() {
            return typeof google !== "undefined" &&
                google.script &&
                google.script.run;
        },

        llamarServidor(metodo, ...argumentos) {
            return new Promise((resolve, reject) => {
                if (!this.tieneAppsScript()) {
                    reject(new Error("Abre esta aplicación desde el enlace de Google Apps Script."));
                    return;
                }

                google.script.run
                    .withSuccessHandler(resolve)
                    .withFailureHandler(error => {
                        reject(new Error(error && error.message
                            ? error.message
                            : "No se pudo completar la operación en Google Sheets."));
                    })[metodo](...argumentos);
            });
        },

        alumnosLocales() {
            try {
                const alumnos = JSON.parse(localStorage.getItem("alumnos") || "[]");
                return Array.isArray(alumnos) ? alumnos : [];
            } catch (error) {
                this.mensaje = "No se pudieron leer los alumnos guardados anteriormente en este dispositivo.";
                return [];
            }
        },

        normalizarAlumnos(alumnos) {
            return alumnos
                .filter(alumno => alumno && alumno.id !== undefined && alumno.nombre)
                .map(alumno => ({
                    id: String(alumno.id),
                    nombre: String(alumno.nombre),
                    atendido: Boolean(alumno.atendido)
                }));
        },

        async cargarAlumnos() {
            this.cargando = true;
            this.sincronizando = true;

            try {
                let alumnos = await this.llamarServidor("obtenerAlumnos");
                if (!alumnos.length) {
                    const anteriores = this.alumnosLocales();
                    if (anteriores.length) {
                        alumnos = await this.llamarServidor("importarAlumnos", anteriores);
                    }
                }
                this.alumnos = this.normalizarAlumnos(alumnos);
                this.disponible = true;
            } catch (error) {
                this.disponible = false;
                this.mensaje = error.message;
            } finally {
                this.cargando = false;
                this.sincronizando = false;
            }
        },

        async sincronizarAlumnos() {
            if (this.sincronizando || this.guardando || !this.tieneAppsScript()) return;

            this.sincronizando = true;
            try {
                const alumnos = await this.llamarServidor("obtenerAlumnos");
                this.alumnos = this.normalizarAlumnos(alumnos);
                this.disponible = true;
            } catch (error) {
                this.disponible = false;
                this.mensaje = error.message;
            } finally {
                this.sincronizando = false;
            }
        },

        async agregaralumno() {
            const nombre = this.nuevo.nombre.trim();
            if (!nombre) {
                this.mensaje = "Escribe el nombre del alumno para registrarlo.";
                return;
            }
            if (!this.disponible || this.guardando) return;

            this.guardando = true;
            try {
                const alumno = await this.llamarServidor("agregarAlumno", nombre);
                this.alumnos.push(this.normalizarAlumnos([alumno])[0]);
                this.nuevo.nombre = "";
                this.mensaje = "Alumno registrado y sincronizado. Ya puedes generar su código QR.";
            } catch (error) {
                this.mensaje = "No se pudo registrar al alumno: " + error.message;
            } finally {
                this.guardando = false;
            }
        },

        async marcaratendido(alumno) {
            if (alumno.atendido) {
                this.mensaje = "Este alumno ya fue atendido.";
                return;
            }
            if (!this.disponible || this.guardando) return;

            this.guardando = true;
            try {
                const actualizado = await this.llamarServidor("marcarAlumnoAtendido", alumno.id);
                const indice = this.alumnos.findIndex(item => item.id === String(actualizado.id));
                if (indice !== -1) {
                    this.alumnos.splice(indice, 1, this.normalizarAlumnos([actualizado])[0]);
                }
                this.mensaje = actualizado.nombre + " ha sido atendido.";
            } catch (error) {
                this.mensaje = "No se pudo actualizar el turno: " + error.message;
            } finally {
                this.guardando = false;
            }
        },

        async buscarporqr(codigo) {
            const alumno = this.alumnos.find(alumno =>
                String(alumno.id) === codigo.trim()
            );

            if (!alumno) {
                this.mensaje = "Alumno no encontrado.";
                return;
            }

            if (alumno.atendido) {
                this.mensaje = alumno.nombre + " ya fue atendido.";
                return;
            }

            await this.marcaratendido(alumno);
        },

        async iniciarscanner() {
            if (this.scanner || !this.disponible) return;

            if (typeof Html5Qrcode === "undefined") {
                this.mensaje = "No se pudo cargar el lector QR. Revisa tu conexión a internet e inténtalo de nuevo.";
                return;
            }

            this.scanner = new Html5Qrcode("reader");

            try {
                await this.scanner.start(
                    { facingMode: "environment" },
                    {
                        fps: 10,
                        qrbox: {
                            width: 250,
                            height: 250
                        }
                    },
                    codigo => {
                        if (this.procesando) return;

                        this.procesando = true;
                        this.buscarporqr(codigo).finally(() => {
                            setTimeout(() => {
                                this.procesando = false;
                            }, 2000);
                        });
                    }
                );
                this.mensaje = "Cámara activada. Coloca un código QR frente a la cámara.";
            } catch (error) {
                this.scanner = null;
                this.mensaje = "No se pudo activar la cámara. Verifica los permisos y que la página use HTTPS o localhost.";
            }
        },

        async detenerscanner() {
            if (this.scanner) {
                try {
                    await this.scanner.stop();
                    await this.scanner.clear();
                    this.scanner = null;
                    this.mensaje = "Cámara detenida.";
                } catch (error) {
                    this.mensaje = "No se pudo detener la cámara. " + (error.message || "Inténtalo de nuevo.");
                }
            }
        },

        async generarqr(alumno) {
            if (typeof QRCode === "undefined") {
                this.mensaje = "No se pudo cargar el generador de códigos QR. Revisa tu conexión a internet.";
                return;
            }

            this.alumnoqr = alumno;
            await nextTick();

            const contenedor = document.getElementById("codigoQR");
            contenedor.innerHTML = "";

            new QRCode(contenedor, {
                text: String(alumno.id),
                width: 200,
                height: 200
            });
        }
    },

    mounted() {
        this.cargarAlumnos();
        this.intervaloSincronizacion = setInterval(this.sincronizarAlumnos, 15000);
    },

    beforeUnmount() {
        clearInterval(this.intervaloSincronizacion);
        this.detenerscanner();
    }
}).mount("#app");
