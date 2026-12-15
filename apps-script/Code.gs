const SPREADSHEET_ID_PROPERTY = "EXAMEN2_SPREADSHEET_ID";
const STUDENTS_SHEET_NAME = "Alumnos";
const STUDENTS_HEADERS = ["id", "nombre", "atendido"];

function doGet() {
    let html = HtmlService.createHtmlOutputFromFile("examen2").getContent();
    const styles = HtmlService.createHtmlOutputFromFile("styles").getContent();
    const client = HtmlService.createHtmlOutputFromFile("client").getContent();
    const styleLink = '<link rel="stylesheet" href="css/examen2.css">';
    const clientScript = '<script src="js/examen2.js"></script>';

    if (!html.includes(styleLink) || !html.includes(clientScript)) {
        throw new Error("No se encontraron las referencias esperadas a CSS y JavaScript en examen2.html.");
    }

    html = html
        .replace(styleLink, "<style>\n" + styles + "\n</style>")
        .replace(clientScript, "<script>\n" + client + "\n</script>");

    return HtmlService.createHtmlOutput(html)
        .setTitle("Sistema de turnos | Atención escolar");
}

function setup_() {
    const properties = PropertiesService.getScriptProperties();
    if (properties.getProperty(SPREADSHEET_ID_PROPERTY)) {
        throw new Error("La hoja ya está configurada. Revisa las propiedades del proyecto antes de volver a ejecutar setup().");
    }

    const spreadsheet = SpreadsheetApp.create("Sistema de turnos - Alumnos");
    const sheet = spreadsheet.getSheets()[0];
    sheet.setName(STUDENTS_SHEET_NAME);
    sheet.getRange(1, 1, 1, STUDENTS_HEADERS.length).setValues([STUDENTS_HEADERS]);
    sheet.getRange("A:B").setNumberFormat("@");
    sheet.setFrozenRows(1);

    properties.setProperty(SPREADSHEET_ID_PROPERTY, spreadsheet.getId());
    Logger.log("Hoja creada: " + spreadsheet.getUrl());
}

function obtenerAlumnos() {
    return leerAlumnos_(obtenerHoja_());
}

function agregarAlumno(nombre) {
    const nombreValidado = validarNombre_(nombre);
    const lock = LockService.getScriptLock();
    lock.waitLock(10000);

    try {
        const sheet = obtenerHoja_();
        const alumno = {
            id: Utilities.getUuid(),
            nombre: nombreValidado,
            atendido: false
        };
        const row = sheet.getLastRow() + 1;
        sheet.getRange(row, 1, 1, 2).setNumberFormat("@");
        sheet.getRange(row, 1, 1, 3).setValues([[
            alumno.id,
            alumno.nombre,
            alumno.atendido
        ]]);
        SpreadsheetApp.flush();
        return alumno;
    } finally {
        lock.releaseLock();
    }
}

function marcarAlumnoAtendido(id) {
    const idBuscado = String(id || "").trim();
    if (!idBuscado) {
        throw new Error("El identificador del alumno no es válido.");
    }

    const lock = LockService.getScriptLock();
    lock.waitLock(10000);

    try {
        const sheet = obtenerHoja_();
        const lastRow = sheet.getLastRow();
        if (lastRow < 2) {
            throw new Error("No hay alumnos registrados.");
        }

        const rows = sheet.getRange(2, 1, lastRow - 1, 3).getValues();
        const index = rows.findIndex(row => String(row[0]) === idBuscado);
        if (index === -1) {
            throw new Error("No se encontró el alumno. Actualiza la lista e inténtalo de nuevo.");
        }

        const rowNumber = index + 2;
        sheet.getRange(rowNumber, 3).setValue(true);
        SpreadsheetApp.flush();
        return {
            id: String(rows[index][0]),
            nombre: String(rows[index][1]),
            atendido: true
        };
    } finally {
        lock.releaseLock();
    }
}

function importarAlumnos(alumnos) {
    if (!Array.isArray(alumnos)) {
        throw new Error("Los datos para importar no tienen el formato esperado.");
    }

    const lock = LockService.getScriptLock();
    lock.waitLock(10000);

    try {
        const sheet = obtenerHoja_();
        if (sheet.getLastRow() > 1) {
            return leerAlumnos_(sheet);
        }

        const ids = new Set();
        const filas = alumnos.map(alumno => {
            if (!alumno || typeof alumno !== "object") return null;
            const nombre = validarNombre_(alumno.nombre);
            let id = String(alumno.id || "").trim();
            if (!id || id.length > 100 || ids.has(id)) {
                id = Utilities.getUuid();
            }
            ids.add(id);
            return [id, nombre, Boolean(alumno.atendido)];
        }).filter(Boolean);

        if (filas.length) {
            sheet.getRange(2, 1, filas.length, 2).setNumberFormat("@");
            sheet.getRange(2, 1, filas.length, 3).setValues(filas);
            SpreadsheetApp.flush();
        }

        return leerAlumnos_(sheet);
    } finally {
        lock.releaseLock();
    }
}

function obtenerHoja_() {
    const spreadsheetId = PropertiesService.getScriptProperties()
        .getProperty(SPREADSHEET_ID_PROPERTY);
    if (!spreadsheetId) {
        throw new Error("La base de datos aún no está configurada. El propietario debe ejecutar setup() en Apps Script.");
    }

    const spreadsheet = SpreadsheetApp.openById(spreadsheetId);
    const sheet = spreadsheet.getSheetByName(STUDENTS_SHEET_NAME);
    if (!sheet) {
        throw new Error("No se encontró la pestaña Alumnos en la hoja configurada.");
    }

    const headers = sheet.getRange(1, 1, 1, STUDENTS_HEADERS.length).getDisplayValues()[0];
    if (STUDENTS_HEADERS.some((header, index) => headers[index] !== header)) {
        throw new Error("Los encabezados de la pestaña Alumnos no son válidos.");
    }
    return sheet;
}

function leerAlumnos_(sheet) {
    const lastRow = sheet.getLastRow();
    if (lastRow < 2) return [];

    return sheet.getRange(2, 1, lastRow - 1, 3).getValues()
        .filter(row => row[0] !== "" && row[1] !== "")
        .map(row => ({
            id: String(row[0]),
            nombre: String(row[1]),
            atendido: row[2] === true || String(row[2]).toLowerCase() === "true"
        }));
}

function validarNombre_(nombre) {
    const nombreValidado = String(nombre || "").trim();
    if (!nombreValidado || nombreValidado.length > 120) {
        throw new Error("Escribe un nombre de hasta 120 caracteres.");
    }
    return nombreValidado;
}
