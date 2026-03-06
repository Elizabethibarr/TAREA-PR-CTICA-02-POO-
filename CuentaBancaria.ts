import * as readline from "readline";

class CuentaBancaria {

    private titular: string;
    private saldo: number;

    constructor(titular: string, saldo: number) {
        this.titular = titular;
        this.saldo = saldo;
    }

    depositar(monto: number): void {
        if (monto <= 0) {
            console.log("Monto inválido");
        } else {
            this.saldo += monto;
        }
    }

    retirar(monto: number): void {
        if (monto <= 0) {
            console.log("Monto inválido");
        } else if (monto > this.saldo) {
            console.log("Fondos insuficientes");
        } else {
            this.saldo -= monto;
        }
    }

    mostrarSaldo(): void {
        console.log("Saldo actual:", this.saldo);
    }
}

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Titular: ", (titular) => {

    rl.question("Saldo inicial: ", (saldoTxt) => {

        const cuenta = new CuentaBancaria(titular, Number(saldoTxt));

        rl.question("Monto a depositar: ", (dep) => {

            cuenta.depositar(Number(dep));

            rl.question("Monto a retirar: ", (ret) => {

                cuenta.retirar(Number(ret));

                cuenta.mostrarSaldo();

                rl.close();

            });

        });

    });

});