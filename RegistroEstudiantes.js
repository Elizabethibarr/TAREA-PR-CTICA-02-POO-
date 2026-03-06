const readline = require("readline");

class Estudiante {

    constructor(nombre, edad, nota, carrera) {
        this.nombre = nombre;
        this.edad = edad;
        this.nota = nota;
        this.carrera = carrera;
    }

    estadoAcademico() {
        return this.nota >= 6 ? "Aprobado" : "Reprobado";
    }

    esMayorDeEdad() {
        return this.edad >= 18;
    }

    mostrar() {
        console.log("\nNombre:", this.nombre);
        console.log("Edad:", this.edad);
        console.log("Carrera:", this.carrera);
        console.log("Nota:", this.nota);
        console.log("Estado:", this.estadoAcademico());
        console.log("Mayor de edad:", this.esMayorDeEdad());
    }
}

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

let estudiantes = [];
let contador = 0;

function registrar() {

    if (contador === 3) {

        console.log("\nLista de estudiantes");

        estudiantes.forEach(e => e.mostrar());

        rl.close();
        return;
    }

    console.log("\nEstudiante", contador + 1);

    rl.question("Nombre: ", (nombre) => {

        rl.question("Edad: ", (edadTxt) => {

            rl.question("Carrera: ", (carrera) => {

                rl.question("Nota: ", (notaTxt) => {

                    const est = new Estudiante(
                        nombre,
                        Number(edadTxt),
                        Number(notaTxt),
                        carrera
                    );

                    estudiantes.push(est);
                    contador++;

                    registrar();

                });

            });

        });

    });

}

registrar();