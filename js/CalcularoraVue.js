if (!window.Vue) {
    const appRoot = document.getElementById("app");
    appRoot.removeAttribute("v-cloak");
    appRoot.innerHTML = '<p class="load-error" role="alert">No se pudo cargar Vue 3. Comprueba tu conexión a internet y vuelve a abrir esta página.</p>';
    throw new Error("Vue 3 no se cargó; revisa la conexión a internet.");
}

function formatResult(value) {
    if (value === 0) {
        return "0";
    }

    return Number(value.toPrecision(12)).toString();
}

const operatorSymbols = {
    add: "+",
    subtract: "−",
    multiply: "×",
    divide: "÷",
    power: "^"
};

window.Vue.createApp({
    data() {
        return {
            display: "0",
            operand: null,
            operator: null,
            waitingForOperand: false,
            lastExpression: "",
            errorMessage: ""
        };
    },
    computed: {
        expressionText() {
            if (this.operator && this.operand !== null) {
                return `${formatResult(this.operand)} ${operatorSymbols[this.operator]}`;
            }

            return this.lastExpression;
        }
    },
    methods: {
        inputDigit(digit) {
            if (this.errorMessage) {
                this.clearAll();
            }

            if (this.waitingForOperand || this.display === "0" || this.display === "-0") {
                this.display = this.display === "-0" ? `-${digit}` : digit;
                this.waitingForOperand = false;
            } else if (this.display.replace(/[-.]/g, "").length < 12) {
                this.display += digit;
            }

            this.lastExpression = "";
        },
        inputDecimal() {
            if (this.errorMessage) {
                this.clearAll();
            }

            if (this.waitingForOperand) {
                this.display = "0.";
                this.waitingForOperand = false;
            } else if (!this.display.includes(".")) {
                this.display += ".";
            }

            this.lastExpression = "";
        },
        setOperator(operator) {
            if (this.errorMessage) {
                return;
            }

            const currentValue = Number(this.display);
            if (this.operator && !this.waitingForOperand) {
                const result = this.calculate(this.operand, currentValue, this.operator);
                if (result === null) {
                    return;
                }

                this.display = formatResult(result);
                this.operand = result;
            } else {
                this.operand = currentValue;
            }

            this.operator = operator;
            this.waitingForOperand = true;
            this.lastExpression = "";
        },
        calculateResult() {
            if (!this.operator || this.operand === null || this.waitingForOperand) {
                return;
            }

            const firstOperand = this.operand;
            const secondOperand = Number(this.display);
            const currentOperator = this.operator;
            const result = this.calculate(firstOperand, secondOperand, currentOperator);

            if (result === null) {
                return;
            }

            this.lastExpression = `${formatResult(firstOperand)} ${operatorSymbols[currentOperator]} ${formatResult(secondOperand)} =`;
            this.display = formatResult(result);
            this.operand = null;
            this.operator = null;
            this.waitingForOperand = true;
        },
        squareCurrent() {
            if (this.errorMessage) {
                return;
            }

            const value = Number(this.display);
            const result = this.calculate(value, value, "multiply");
            if (result !== null) {
                this.completeUnaryOperation(result, `${formatResult(value)}² =`);
            }
        },
        calculateSquareRoot() {
            if (this.errorMessage) {
                return;
            }

            const value = Number(this.display);
            if (value < 0) {
                this.errorMessage = "No se puede calcular la raíz cuadrada de un número negativo.";
                return;
            }

            this.completeUnaryOperation(Math.sqrt(value), `√(${formatResult(value)}) =`);
        },
        completeUnaryOperation(result, expression) {
            this.display = formatResult(result);

            if (this.operator && !this.waitingForOperand) {
                this.lastExpression = "";
                return;
            }

            this.operand = null;
            this.operator = null;
            this.waitingForOperand = true;
            this.lastExpression = expression;
        },
        calculate(firstOperand, secondOperand, operator) {
            let result;

            switch (operator) {
                case "add":
                    result = firstOperand + secondOperand;
                    break;
                case "subtract":
                    result = firstOperand - secondOperand;
                    break;
                case "multiply":
                    result = firstOperand * secondOperand;
                    break;
                case "divide":
                    if (secondOperand === 0) {
                        this.errorMessage = "No se puede dividir entre cero.";
                        return null;
                    }
                    result = firstOperand / secondOperand;
                    break;
                case "power":
                    result = firstOperand ** secondOperand;
                    break;
                default:
                    this.errorMessage = "La operación no es válida.";
                    return null;
            }

            if (Number.isNaN(result)) {
                this.errorMessage = "La potencia no tiene un resultado real.";
                return null;
            }

            if (!Number.isFinite(result)) {
                this.errorMessage = "El resultado está fuera del rango permitido.";
                return null;
            }

            return result;
        },
        toggleSign() {
            if (this.errorMessage) {
                return;
            }

            if (this.waitingForOperand) {
                this.display = "-0";
                this.waitingForOperand = false;
            } else if (this.display !== "0") {
                this.display = this.display.startsWith("-")
                    ? this.display.slice(1)
                    : `-${this.display}`;
            }

            this.lastExpression = "";
        },
        applyPercentage() {
            if (this.errorMessage) {
                return;
            }

            this.display = formatResult(Number(this.display) / 100);
            this.waitingForOperand = false;
            this.lastExpression = "";
        },
        clearAll() {
            this.display = "0";
            this.operand = null;
            this.operator = null;
            this.waitingForOperand = false;
            this.lastExpression = "";
            this.errorMessage = "";
        },
        handleKeydown(event) {
            if (/^\d$/.test(event.key)) {
                event.preventDefault();
                this.inputDigit(event.key);
                return;
            }

            const operators = {
                "+": "add",
                "-": "subtract",
                "*": "multiply",
                "/": "divide",
                "^": "power"
            };

            if (operators[event.key]) {
                event.preventDefault();
                this.setOperator(operators[event.key]);
            } else if (event.key === "." || event.key === ",") {
                event.preventDefault();
                this.inputDecimal();
            } else if (event.key === "Enter" || event.key === "=") {
                event.preventDefault();
                this.calculateResult();
            } else if (event.key === "%") {
                event.preventDefault();
                this.applyPercentage();
            } else if (event.key === "Backspace") {
                event.preventDefault();
                this.backspace();
            } else if (event.key === "Escape") {
                event.preventDefault();
                this.clearAll();
            }
        },
        backspace() {
            if (this.errorMessage || this.waitingForOperand) {
                return;
            }

            this.display = this.display.slice(0, -1);
            if (!this.display || this.display === "-") {
                this.display = "0";
            }
            this.lastExpression = "";
        }
    },
    mounted() {
        window.addEventListener("keydown", this.handleKeydown);
    },
    beforeUnmount() {
        window.removeEventListener("keydown", this.handleKeydown);
    }
}).mount("#app");
