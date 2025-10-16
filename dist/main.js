"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const promptSync = require("prompt-sync");
const calculadora_1 = require("./calculadora");
const prompt = promptSync();
function main() {
    console.log("========== CALCULADORA==========");
    const num1 = Number(prompt("Ingrese el primer numero: "));
    const operador = prompt("Ingrese el operador [+] [-] [*] [/]: ");
    const num2 = Number(prompt("Ingrese el segundo numero: "));
    // creamos un objeto de la clase calculadora
    const calcu = new calculadora_1.calculadora(num1, num2, operador);
    //metodo calcular() del objeto
    const resultado = calcu.calcular();
    // se muestra el resultado
    console.log("Resultado: ", resultado);
}
main();
