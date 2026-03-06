const readline = require("readline");

class CuentaBancaria {

    constructor(titular, saldo) {
        this.titular = titular;
        this.saldo = saldo;
    }

    depositar(monto) {
        if (monto <= 0) {
            console.log("Monto inválido");
        } else {
            this.saldo += monto;
        }
    }

    retirar(monto) {
        if (monto <= 0) {
            console.log("Monto inválido");
        } else if (monto > this.saldo) {
            console.log("Fondos insuficientes");
        } else {
            this.saldo -= monto;
        }
    }

    mostrarSaldo() {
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