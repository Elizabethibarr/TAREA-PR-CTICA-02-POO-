import * as readline from "readline";

class Estudiante {

    private nombre: string;
    private edad: number;
    private nota: number;
    private carrera: string;

    constructor(nombre: string, edad: number, nota: number, carrera: string) {
        this.nombre = nombre;
        this.edad = edad;
        this.nota = nota;
        this.carrera = carrera;
    }

    estadoAcademico(): string {
        if (this.nota >= 6) {
            return "Aprobado";
        } else {
            return "Reprobado";
        }
    }

    esMayorDeEdad(): boolean {
        return this.edad >= 18;
    }

    mostrar(): void {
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

let estudiantes: Estudiante[] = [];
let contador: number = 0;

function registrar(): void {

    if (contador === 3) {

        console.log("\nLista de estudiantes:");

        estudiantes.forEach((est) => {
            est.mostrar();
        });

        rl.close();
        return;
    }

    console.log("\nEstudiante", contador + 1);

    rl.question("Nombre: ", (nombre) => {

        rl.question("Edad: ", (edadTxt) => {

            const edad = Number(edadTxt);

            rl.question("Carrera: ", (carrera) => {

                rl.question("Nota: ", (notaTxt) => {

                    const nota = Number(notaTxt);

                    const estudiante = new Estudiante(nombre, edad, nota, carrera);

                    estudiantes.push(estudiante);

                    contador++;

                    registrar();

                });

            });

        });

    });

}

registrar();