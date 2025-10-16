"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.calculadora = void 0;
class calculadora {
    constructor(num1, num2, operador) {
        this.num1 = num1;
        this.num2 = num2;
        this.operador = operador;
    }
    sumar() {
        return this.num1 + this.num2;
    }
    restar() {
        return this.num1 - this.num2;
    }
    multiplicar() {
        return this.num1 * this.num2;
    }
    dividir() {
        if (this.num2 === 0) {
            return "No se puede dividir por 0";
        }
        return this.num1 / this.num2;
    }
    calcular() {
        switch (this.operador) {
            case "+":
                return this.sumar();
            case "-":
                return this.restar();
            case "*":
                return this.multiplicar();
            case "/":
                return this.dividir();
            default:
                return "Operador invalido";
        }
    }
}
exports.calculadora = calculadora;
