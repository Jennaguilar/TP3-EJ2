export class calculadora {
    private num1 : number;
    private num2 : number;
    private operador: string;


    constructor(num1: number, num2: number, operador: string){
        this.num1 = num1;
        this.num2 = num2;
        this.operador = operador;
    }


    private sumar(): number{
        return this.num1 + this.num2;
    }

    
    private restar(): number{
        return this.num1 - this.num2;
    }


    
    private multiplicar(): number{
        return this.num1 * this.num2;
    }


    
    private dividir(): number | string{
        if (this.num2 === 0){
            return "No se puede dividir por 0";
        }
        return this.num1 / this.num2;
    }


    public calcular(): number | string {
        switch (this.operador){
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