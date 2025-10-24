const Estudiante = [
    {
        cedula: "099876543",
        apellidos: "vera castillo",
        nombres:"sofia valentina ",
        programaAcademico: "Psicologa",
        materias: ["Psicologia ", "sociales", "humanidasdes"],
        promedioNotas: 9.25
    },
    {
        cedula: "097654321",
        apellido: "martinez lopes",
        nombres: "carlos andres",
        programaAcademico:"contabilidad",
        materias:["qumica","bilogia", "ingles"],
        primedioNotas:8.1
    },
    {
        cedula:"097654321",
        apellido:"Rodriguez sanchez",
        nombres:"ana lucia",
        programaAcademico:"derecho",
        materias:["humanidades","procesal","ingles,"],
        promedioNota: 8.95
    },
    {
        cedula:"091234678",
        apellidos:"torres sanbrazo",
        nombres: "diego alejandro",
        programaAcademico:"Arquitectura",
        materias:["dibujo","calculo","ingles"],
        PromedioNota:8.52

    },
    {
        cedula:"099876543",
        apellidos:"vera castillo",
        nombres:" sofia  vaelntina",
        programaAcademico:"Psicologia",
        materias:["psicologia","sociales","humanidades"],
        promedioNotas:9.25

    },
];

function buscarEstudiantePorCedula(cedulaBuscada) {
    const estudianteEncontrado = Estudiante.find(estudiante => estudiante.cedula === cedulaBuscada);
    if (estudianteEncontrado) {
        console.log("Estudiante encontrado:");
        console.log(`Cédula: ${estudianteEncontrado.cedula}`);
        console.log(`Nombres: ${estudianteEncontrado.nombres}`);
        console.log(`Apellidos: ${estudianteEncontrado.apellidos}`);
        console.log(`Programa Académico: ${estudianteEncontrado.programaAcademico}`);
        console.log(`Materias: ${estudianteEncontrado.materias.join(", ")}`);
        console.log(`Promedio de Notas: ${estudianteEncontrado.promedioNotas}`);
        return estudianteEncontrado;
    } else {
        return "Estudiante no encontrado";
    
    }
}
buscarEstudiantePorCedula("097654321");
buscarEstudiantePorCedula("091234678");
