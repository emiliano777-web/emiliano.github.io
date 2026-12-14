const { createApp, nextTick } = Vue;

createApp({
    data() {
        return {
            alumnos: JSON.parse(localStorage.getItem("alumnos") || "[]"),
            nuevo: {
                nombre: ""
            },
            buscar: "",
            mensaje: "",
            alumnoqr: null,
            scanner: null,
            procesando: false
        };
    },

    computed: {
        alumnosfiltrados() {
            return this.alumnos.filter(alumno =>
                alumno.nombre.toLowerCase().includes(this.buscar.toLowerCase())
            );
        }
    },

    methods: {
        guardar() {
            localStorage.setItem("alumnos", JSON.stringify(this.alumnos));
        },

        agregaralumno() {
            if (!this.nuevo.nombre.trim()) {
                this.mensaje = "Escribe el nombre del alumno para registrarlo.";
                return;
            }

            this.alumnos.push({
                id: Date.now(),
                nombre: this.nuevo.nombre.trim(),
                atendido: false
            });

            this.nuevo.nombre = "";
            this.guardar();
            this.mensaje = "Alumno registrado. Ya puedes generar su código QR.";
        },

        marcaratendido(alumno) {
            if (alumno.atendido) {
                this.mensaje = "este alumno ya fue atendido";
                return;
            }

            alumno.atendido = true;
            this.guardar();
            this.mensaje = alumno.nombre + " ha sido atendido";
        },

        buscarporqr(codigo) {
            const alumno = this.alumnos.find(alumno =>
                String(alumno.id) === codigo.trim()
            );

            if (!alumno) {
                this.mensaje = "alumno no encontrado";
                return;
            }

            if (alumno.atendido) {
                this.mensaje = alumno.nombre + " ya fue atendido";
                return;
            }

            this.marcaratendido(alumno);
        },

        async iniciarscanner() {
            if (this.scanner) return;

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
                        this.buscarporqr(codigo);

                        setTimeout(() => {
                            this.procesando = false;
                        }, 2000);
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
        this.guardar();
    },

    beforeUnmount() {
        this.detenerscanner();
    }
}).mount("#app");