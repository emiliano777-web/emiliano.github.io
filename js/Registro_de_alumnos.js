if (!window.Vue) {
    const appRoot = document.getElementById("app");
    appRoot.removeAttribute("v-cloak");
    appRoot.innerHTML = '<p class="load-error" role="alert">No se pudo cargar Vue 3. Comprueba tu conexión a internet y vuelve a abrir esta página.</p>';
    throw new Error("Vue 3 no se cargó; revisa la conexión a internet.");
}

function createEmptyForm() {
    return {
        cycle: "2023-2024",
        classroom: "1",
        paternalSurname: "",
        maternalSurname: "",
        givenNames: "",
        curp: "",
        sex: "",
        birthDate: "",
        shift: "",
        secondarySchool: "",
        secondaryType: "",
        average: "",
        graduationYear: "",
        secondaryState: "",
        guardianName: "",
        street: "",
        neighborhood: "",
        postalCode: "",
        municipality: "",
        state: "",
        city: "",
        phone1: "",
        phone2: "",
        examDate: ""
    };
}

const storageKey = "registro-alumnos-v1";
const jsonFileName = "registro_alumnos.json";
let selectedDirectoryHandle = null;

function isSavedStudent(student) {
    const textFields = [
        "cycle",
        "classroom",
        "paternalSurname",
        "maternalSurname",
        "givenNames",
        "curp",
        "sex",
        "birthDate",
        "shift",
        "secondarySchool",
        "secondaryType",
        "secondaryState",
        "guardianName",
        "street",
        "neighborhood",
        "postalCode",
        "municipality",
        "state",
        "city",
        "phone1",
        "phone2",
        "examDate",
        "fullName",
        "specialty",
        "registeredAt"
    ];

    return Boolean(
        student &&
        typeof student === "object" &&
        !Array.isArray(student) &&
        typeof student.folio === "string" &&
        /^\d{5}$/.test(student.folio) &&
        textFields.every(field => typeof student[field] === "string") &&
        Number.isInteger(student.age) &&
        Number.isFinite(student.average) &&
        Number.isInteger(student.graduationYear) &&
        Array.isArray(student.specialties) &&
        student.specialties.every(specialty => typeof specialty === "string")
    );
}

function readSavedStudents() {
    let serialized;
    try {
        serialized = window.localStorage.getItem(storageKey);
    } catch {
        return {
            students: [],
            error: "No se pudo acceder al almacenamiento local. Selecciona la carpeta Paginaweb para recuperar o guardar los datos.",
            requiresRecovery: false
        };
    }

    if (serialized === null) {
        return { students: [], error: "", requiresRecovery: false };
    }

    let students;
    try {
        students = JSON.parse(serialized);
    } catch {
        return {
            students: [],
            error: "Los datos del navegador no contienen JSON válido. Selecciona una carpeta Paginaweb con un archivo válido para recuperarlos.",
            requiresRecovery: true
        };
    }

    if (!areSavedStudents(students)) {
        return {
            students: [],
            error: "El JSON del navegador tiene un formato inesperado. Selecciona una carpeta Paginaweb con un archivo válido para recuperarlo.",
            requiresRecovery: true
        };
    }

    return { students, error: "", requiresRecovery: false };
}

function getNextFolio(students) {
    return students.reduce(
        (next, student) => Math.max(next, Number(student.folio) + 1),
        2
    );
}

function areSavedStudents(students) {
    if (!Array.isArray(students) || !students.every(isSavedStudent)) {
        return false;
    }

    return new Set(students.map(student => student.folio)).size === students.length;
}

async function readDirectoryStudents(directoryHandle) {
    let fileHandle;
    try {
        fileHandle = await directoryHandle.getFileHandle(jsonFileName);
    } catch (error) {
        if (error.name === "NotFoundError") {
            return null;
        }
        throw error;
    }

    const file = await fileHandle.getFile();
    const contents = await file.text();
    if (!contents.trim()) {
        return [];
    }

    let students;
    try {
        students = JSON.parse(contents);
    } catch {
        throw new Error(`${jsonFileName} no contiene JSON válido; no se modificó.`);
    }

    if (!areSavedStudents(students)) {
        throw new Error(`${jsonFileName} tiene un formato inesperado o fichas repetidas; no se modificó.`);
    }

    return students;
}

function mergeStudentRecords(fileStudents, browserStudents) {
    const recordsByFolio = new Map(fileStudents.map(student => [student.folio, student]));

    browserStudents.forEach(student => {
        const existingStudent = recordsByFolio.get(student.folio);
        if (existingStudent && existingStudent.curp !== student.curp) {
            throw new Error(`La ficha ${student.folio} tiene aspirantes distintos en el archivo y en el navegador.`);
        }
        if (!existingStudent) {
            recordsByFolio.set(student.folio, student);
        }
    });

    return Array.from(recordsByFolio.values()).sort(
        (first, second) => Number(second.folio) - Number(first.folio)
    );
}

const states = [
    "Aguascalientes",
    "Baja California",
    "Baja California Sur",
    "Campeche",
    "Chiapas",
    "Chihuahua",
    "Ciudad de México",
    "Coahuila",
    "Colima",
    "Durango",
    "Estado de México",
    "Guanajuato",
    "Guerrero",
    "Hidalgo",
    "Jalisco",
    "Michoacán",
    "Morelos",
    "Nayarit",
    "Nuevo León",
    "Oaxaca",
    "Puebla",
    "Querétaro",
    "Quintana Roo",
    "San Luis Potosí",
    "Sinaloa",
    "Sonora",
    "Tabasco",
    "Tamaulipas",
    "Tlaxcala",
    "Veracruz",
    "Yucatán",
    "Zacatecas"
];

window.Vue.createApp({
    data() {
        const savedRecords = readSavedStudents();

        return {
            form: createEmptyForm(),
            specialtiesSelected: ["", "", ""],
            specialties: [
                "050 BT Enfermería General",
                "176 BT Administración",
                "078 BT Contabilidad"
            ],
            secondaryTypes: [
                "05 Secundaria Estatal General",
                "Secundaria técnica",
                "Telesecundaria",
                "Secundaria particular",
                "Otra"
            ],
            states,
            students: savedRecords.students,
            nextFolio: getNextFolio(savedRecords.students),
            storageError: savedRecords.error,
            storageBlocked: savedRecords.requiresRecovery,
            folderName: "",
            isSelectingFolder: false,
            successMessage: "",
            formError: ""
        };
    },
    computed: {
        folio() {
            return String(this.nextFolio).padStart(5, "0");
        },
        age() {
            if (!this.form.birthDate) {
                return null;
            }

            const birthDate = new Date(`${this.form.birthDate}T00:00:00`);
            if (Number.isNaN(birthDate.getTime())) {
                return null;
            }

            const today = new Date();
            let years = today.getFullYear() - birthDate.getFullYear();
            const birthdayHasPassed =
                today.getMonth() > birthDate.getMonth() ||
                (today.getMonth() === birthDate.getMonth() && today.getDate() >= birthDate.getDate());

            if (!birthdayHasPassed) {
                years -= 1;
            }

            return years >= 0 ? years : null;
        },
        today() {
            const date = new Date();
            const year = date.getFullYear();
            const month = String(date.getMonth() + 1).padStart(2, "0");
            const day = String(date.getDate()).padStart(2, "0");
            return `${year}-${month}-${day}`;
        },
        currentYear() {
            return new Date().getFullYear();
        }
    },
    methods: {
        normalizeCurp(event) {
            const curp = event.target.value.toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 18);
            this.form.curp = curp;
            event.target.value = curp;
        },
        async selectFolder() {
            if (typeof window.showDirectoryPicker !== "function") {
                this.storageError = "Este navegador no permite escribir directamente en carpetas. Usa Chrome o Edge para seleccionar Paginaweb.";
                return;
            }

            this.isSelectingFolder = true;
            this.storageError = "";
            try {
                const directoryHandle = await window.showDirectoryPicker({ mode: "readwrite" });
                if (directoryHandle.name.toLowerCase() !== "paginaweb") {
                    throw new Error("Selecciona la carpeta llamada Paginaweb.");
                }

                const fileStudents = await readDirectoryStudents(directoryHandle);
                if (this.storageBlocked && fileStudents === null) {
                    throw new Error("No existe un JSON válido en esa carpeta para recuperar los datos guardados del navegador.");
                }

                const students = fileStudents === null
                    ? this.students
                    : mergeStudentRecords(fileStudents, this.students);

                selectedDirectoryHandle = directoryHandle;
                this.folderName = directoryHandle.name;
                if (!await this.persistStudents(students)) {
                    selectedDirectoryHandle = null;
                    this.folderName = "";
                    return;
                }

                this.nextFolio = getNextFolio(students);
                this.successMessage = `Los registros se sincronizaron con ${jsonFileName}.`;
            } catch (error) {
                this.storageError = error.name === "AbortError"
                    ? "No se seleccionó una carpeta. El registro requiere elegir Paginaweb."
                    : `No se pudo preparar el archivo JSON: ${error.message}`;
            } finally {
                this.isSelectingFolder = false;
            }
        },
        async persistStudents(students) {
            if (!selectedDirectoryHandle) {
                this.storageError = "Selecciona primero la carpeta Paginaweb para guardar el archivo JSON.";
                return false;
            }

            try {
                const fileHandle = await selectedDirectoryHandle.getFileHandle(jsonFileName, { create: true });
                const writable = await fileHandle.createWritable();
                await writable.write(JSON.stringify(students, null, 2));
                await writable.close();
            } catch (error) {
                this.storageError = `No se pudo guardar ${jsonFileName} en Paginaweb: ${error.message}`;
                return false;
            }

            this.students = students;
            this.storageError = "";
            this.storageBlocked = false;

            try {
                window.localStorage.setItem(storageKey, JSON.stringify(students, null, 2));
            } catch {
                this.storageError = `El archivo ${jsonFileName} sí se guardó, pero no se pudo actualizar la copia del navegador.`;
            }

            return true;
        },
        async registerStudent() {
            if (this.storageBlocked) {
                return;
            }

            if (!selectedDirectoryHandle) {
                this.storageError = "Selecciona primero la carpeta Paginaweb para guardar el registro en JSON.";
                return;
            }

            const selectedSpecialties = this.specialtiesSelected.filter(Boolean);
            if (selectedSpecialties.length === 0) {
                this.formError = "Selecciona al menos una especialidad.";
                return;
            }

            if (this.age === null) {
                this.formError = "Revisa la fecha de nacimiento del aspirante.";
                return;
            }

            const student = {
                folio: this.folio,
                fullName: `${this.form.paternalSurname} ${this.form.maternalSurname} ${this.form.givenNames}`.trim(),
                ...this.form,
                age: this.age,
                specialties: selectedSpecialties,
                specialty: selectedSpecialties[0],
                registeredAt: new Date().toISOString()
            };
            const updatedStudents = [student, ...this.students];
            if (!await this.persistStudents(updatedStudents)) {
                return;
            }

            this.nextFolio += 1;
            this.form = createEmptyForm();
            this.specialtiesSelected = ["", "", ""];
            this.formError = "";
            this.successMessage = `El registro se guardó en Paginaweb/${jsonFileName}.`;
        },
        cancelForm() {
            this.form = createEmptyForm();
            this.specialtiesSelected = ["", "", ""];
            this.formError = "";
            this.successMessage = "";
        },
        exportJson() {
            if (this.students.length === 0) {
                return;
            }

            const json = JSON.stringify(this.students, null, 2);
            const file = new Blob([json], { type: "application/json;charset=utf-8" });
            const url = window.URL.createObjectURL(file);
            const link = document.createElement("a");
            link.href = url;
            link.download = `registro-alumnos-${new Date().toISOString().slice(0, 10)}.json`;
            document.body.appendChild(link);
            link.click();
            link.remove();
            window.setTimeout(() => window.URL.revokeObjectURL(url), 0);
            this.successMessage = "Se descargó el archivo JSON con todos los registros.";
        },
        async removeStudent(folio) {
            const updatedStudents = this.students.filter(student => student.folio !== folio);
            if (!await this.persistStudents(updatedStudents)) {
                return;
            }

            this.successMessage = `Se quitó la ficha ${folio} de Paginaweb/${jsonFileName}.`;
            this.formError = "";
        }
    }
}).mount("#app");
