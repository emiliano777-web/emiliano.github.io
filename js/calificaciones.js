const gradesForm = document.getElementById("grades-form");
const gradesTable = document.getElementById("grades-table");
const emptyState = document.getElementById("empty-state");
const formMessage = document.getElementById("form-message");
const students = [];

function makeCell(text) {
    const cell = document.createElement("td");
    cell.textContent = text;
    return cell;
}

function renderStudents() {
    gradesTable.replaceChildren();
    emptyState.hidden = students.length > 0;

    students.forEach((student, index) => {
        const row = document.createElement("tr");
        const average = (student.partialOne + student.partialTwo + student.partialThree) / 3;
        const passed = average >= 6;

        row.append(
            makeCell(student.name),
            makeCell(student.group),
            makeCell(student.partialOne.toFixed(1)),
            makeCell(student.partialTwo.toFixed(1)),
            makeCell(student.partialThree.toFixed(1)),
            makeCell(average.toFixed(2))
        );

        const resultCell = document.createElement("td");
        const status = document.createElement("span");
        status.className = passed ? "status" : "status status-needs-work";
        status.textContent = passed ? "Aprobado" : "Requiere apoyo";
        resultCell.append(status);
        row.append(resultCell);

        const actionCell = document.createElement("td");
        const deleteButton = document.createElement("button");
        deleteButton.className = "delete-button";
        deleteButton.type = "button";
        deleteButton.dataset.index = String(index);
        deleteButton.setAttribute("aria-label", `Eliminar registro de ${student.name}`);
        deleteButton.textContent = "Eliminar";
        actionCell.append(deleteButton);
        row.append(actionCell);

        gradesTable.append(row);
    });
}

gradesForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(gradesForm);
    students.push({
        name: String(formData.get("student")).trim(),
        group: String(formData.get("group")).trim(),
        partialOne: Number(formData.get("partialOne")),
        partialTwo: Number(formData.get("partialTwo")),
        partialThree: Number(formData.get("partialThree"))
    });

    renderStudents();
    gradesForm.reset();
    formMessage.textContent = "Calificaciones registradas.";
});

gradesTable.addEventListener("click", (event) => {
    if (!(event.target instanceof Element)) {
        return;
    }

    const button = event.target.closest("button[data-index]");
    if (!button) {
        return;
    }

    students.splice(Number(button.dataset.index), 1);
    renderStudents();
    formMessage.textContent = "Registro eliminado.";
});

gradesForm.addEventListener("input", () => {
    formMessage.textContent = "";
});
