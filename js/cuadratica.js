const form = document.getElementById("quadratic-form");
const result = document.getElementById("quadratic-result");
const resultTitle = document.getElementById("result-title");
const resultRoots = document.getElementById("result-roots");
const resultDetail = document.getElementById("result-detail");

function formatNumber(value) {
    const rounded = Number(value.toFixed(6));
    return Object.is(rounded, -0) ? "0" : String(rounded);
}

form.addEventListener("submit", (event) => {
    event.preventDefault();

    const a = Number(form.elements.namedItem("a").value);
    const b = Number(form.elements.namedItem("b").value);
    const c = Number(form.elements.namedItem("c").value);

    if (a === 0) {
        resultTitle.textContent = "El coeficiente a no puede ser cero.";
        resultRoots.textContent = "Con a = 0, la ecuación deja de ser cuadrática.";
        resultDetail.textContent = "";
        result.hidden = false;
        return;
    }

    const discriminant = b * b - 4 * a * c;
    resultDetail.textContent = `Discriminante: D = b² − 4ac = ${formatNumber(discriminant)}.`;

    if (discriminant > 0) {
        const rootOne = (-b + Math.sqrt(discriminant)) / (2 * a);
        const rootTwo = (-b - Math.sqrt(discriminant)) / (2 * a);
        resultTitle.textContent = "La ecuación tiene dos soluciones reales.";
        resultRoots.textContent = `x₁ = ${formatNumber(rootOne)}; x₂ = ${formatNumber(rootTwo)}.`;
    } else if (discriminant === 0) {
        const root = -b / (2 * a);
        resultTitle.textContent = "La ecuación tiene una solución real doble.";
        resultRoots.textContent = `x = ${formatNumber(root)}.`;
    } else {
        const realPart = -b / (2 * a);
        const imaginaryPart = Math.sqrt(-discriminant) / Math.abs(2 * a);
        resultTitle.textContent = "La ecuación tiene dos soluciones complejas.";
        resultRoots.textContent =
            `x₁ = ${formatNumber(realPart)} + ${formatNumber(imaginaryPart)}i; ` +
            `x₂ = ${formatNumber(realPart)} − ${formatNumber(imaginaryPart)}i.`;
    }

    result.hidden = false;
});

form.addEventListener("input", () => {
    result.hidden = true;
});
