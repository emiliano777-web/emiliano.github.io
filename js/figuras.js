const figureForms = document.querySelectorAll(".figure-form");
const formatter = new Intl.NumberFormat("es-MX", { maximumFractionDigits: 2 });

figureForms.forEach((form) => {
    form.addEventListener("submit", (event) => {
        event.preventDefault();

        const value = (name) => Number(form.elements.namedItem(name).value);
        const output = form.querySelector(".figure-result");
        const measurements = Array.from(form.elements)
            .filter((element) => element instanceof HTMLInputElement)
            .map((element) => Number(element.value));

        if (measurements.some((measurement) => measurement <= 0)) {
            output.textContent = "Ingresa medidas mayores que cero.";
            return;
        }

        let area;
        let perimeter;

        switch (form.dataset.figure) {
            case "square": {
                const side = value("side");
                area = side * side;
                perimeter = 4 * side;
                break;
            }
            case "rectangle": {
                const base = value("base");
                const height = value("height");
                area = base * height;
                perimeter = 2 * (base + height);
                break;
            }
            case "triangle": {
                const base = value("base");
                const height = value("height");
                const sideA = value("sideA");
                const sideB = value("sideB");
                if (sideA + sideB <= base || base + sideA <= sideB || base + sideB <= sideA) {
                    output.textContent = "Las medidas de los lados no forman un triángulo.";
                    return;
                }
                area = (base * height) / 2;
                perimeter = base + sideA + sideB;
                break;
            }
            case "circle": {
                const radius = value("radius");
                area = Math.PI * radius ** 2;
                perimeter = 2 * Math.PI * radius;
                break;
            }
            default:
                return;
        }

        if ([area, perimeter].some((measurement) => !Number.isFinite(measurement))) {
            output.textContent = "Las medidas son demasiado grandes para calcularse.";
            return;
        }

        output.textContent =
            `Área: ${formatter.format(area)} cm² · Perímetro: ${formatter.format(perimeter)} cm.`;
    });
});
