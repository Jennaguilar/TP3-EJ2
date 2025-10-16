import * as promptSync from "prompt-sync";
import { calculadora } from "./calculadora";

const prompt = promptSync();

function main(): void{
    
    console.log("========== CALCULADORA==========");

    const num1: number = Number(prompt("Ingrese el primer numero: "));
    const operador: string = prompt("Ingrese el operador [+] [-] [*] [/]: ");
    const num2: number = Number(prompt("Ingrese el segundo numero: "));

    // creamos un objeto de la clase calculadora
    const calcu = new calculadora(num1, num2, operador);

    //metodo calcular() del objeto
    const resultado = calcu.calcular();

    // se muestra el resultado
    console.log("Resultado: ", resultado);

}

main();