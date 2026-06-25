interface Libro {
    titulo: string;
    autor: string;
    isbn: string;
    fechaPrestamo: string;
    fechaDevolucionPrevista: string;
    tipoUsuario: "estudiante" | "profesor" | "general";

}

interface ReporteMulta {
    titulo: string;
    diasRetraso: number;
    multa: number;
    tipoUsuario: string;
}

function calcularDiasRetraso(
    fechaDevolucionPrevista: string,
    fechaActual: string
): number {

    const fechaLimite = new Date(fechaDevolucionPrevista);
    const hoy = new Date(fechaActual);

    const diferenciaMs = hoy.getTime() - fechaLimite.getTime();

    const dias = Math.floor(
        diferenciaMs / (1000 * 60 * 60 * 24)
    );

    return dias > 0 ? dias : 0;
}

function calcularMulta(
    diasRetraso: number,
    tipoUsuario: string
): number {

    if (diasRetraso === 0) {
        return 0;
    }

    switch (tipoUsuario) {

        case "estudiante":
            return diasRetraso * 50;

        case "profesor":
            return diasRetraso * 30;

        case "general":
            return diasRetraso * 100;

        default:
            return 0;
    }
}

function procesarBiblioteca(
    libros: Libro[],
    fechaActual: string
): ReporteMulta[] {

    const reporte: ReporteMulta[] = [];

    for (const libro of libros) {

        const dias = calcularDiasRetraso(
            libro.fechaDevolucionPrevista,
            fechaActual
        );

        const multa = calcularMulta(
            dias,
            libro.tipoUsuario
        );

        reporte.push({
            titulo: libro.titulo,
            diasRetraso: dias,
            multa: multa,
            tipoUsuario: libro.tipoUsuario
        });
    }

    return reporte;
}

const librosEnPrestamo: Libro[] = [

{
    titulo: "Cien años de soledad",
    autor: "Gabriel García Márquez",
    isbn: "111",
    fechaPrestamo: "2024-06-01",
    fechaDevolucionPrevista: "2024-06-20",
    tipoUsuario: "estudiante"
},

{
    titulo: "El Aleph",
    autor: "Jorge Luis Borges",
    isbn: "222",
    fechaPrestamo: "2024-05-15",
    fechaDevolucionPrevista: "2024-06-01",
    tipoUsuario: "estudiante"
},

{
    titulo: "Rayuela",
    autor: "Julio Cortázar",
    isbn: "333",
    fechaPrestamo: "2024-05-20",
    fechaDevolucionPrevista: "2024-06-10",
    tipoUsuario: "profesor"
},

{
    titulo: "Martín Fierro",
    autor: "José Hernández",
    isbn: "444",
    fechaPrestamo: "2024-05-25",
    fechaDevolucionPrevista: "2024-06-05",
    tipoUsuario: "general"
}

];

const fechaHoy = "2024-06-15";

const reporte = procesarBiblioteca(
    librosEnPrestamo,
    fechaHoy
);


let totalMultas = 0;
let librosConRetraso = 0;

console.log("================================");
console.log("REPORTE DE BIBLIOTECA");
console.log("================================");

for (const item of reporte) {

    console.log(`Libro: ${item.titulo}`);
    console.log(`Usuario: ${item.tipoUsuario}`);

    if (item.diasRetraso > 0) {

        console.log(
            `Días de retraso: ${item.diasRetraso}`
        );

        librosConRetraso++;

    } else {

        console.log("Sin retraso");
    }

    console.log(`Multa: $${item.multa}`);
    console.log("");

    totalMultas += item.multa;
}

console.log(
    `TOTAL DE MULTAS: $${totalMultas}`
);

console.log(
    `LIBROS CON RETRASO: ${librosConRetraso} de ${reporte.length}`
);

