const estudiantes = [];

function agregarEstudiante(cedula, apellidos, nombres, programas,promedio, materias=[]) {
     if (estudiantes.some(est => est.cedula === cedula)) {
  console.log(` Ya existe un estudiante con la cédula ${cedula}`);
  return;
} 
    const nuevoEstudiante ={
        cedula,
        apellidos,
        nombres,
        programas,
        materias,
        promedio,
    };
    
    estudiantes.push (nuevoEstudiante);   
    console.log(`Estudiante agregado: "${nombres}" ${apellidos}`);
}
function listaEstudiantes(){

    if(estudiantes.length===0){
        console.log("No hay estudiantes registrados.");
        return;
    }
    const ordenados = [...estudiantes].sort((a, b) => a.apellidos.localeCompare(b.apellidos));
    console.log("Estudiantes registrados:");
    ordenados.forEach((estudiante, index) => {
        console.log(`${index + 1}. Cédula: ${estudiante.cedula}, Nombres: ${estudiante.nombres}, Apellidos: ${estudiante.apellidos}, Programa Académico: ${estudiante.programas}, Promedio: ${estudiante.promedio}`);
    });


}
    function actualizarEstudiante(cedula, nuevosDatos) {
  const index = estudiantes.findIndex(est => est.cedula === cedula);
  if (index !== -1) {
    estudiantes[index] = { ...estudiantes[index], ...nuevosDatos };
    console.log(`Estudiante actualizado: ${estudiantes[index].nombres}`);
  } else {
    console.log(`No se encontró estudiante con la cédula ${cedula}`);
  }
}

function eliminarEstudiante(cedula) {
  const index = estudiantes.findIndex(est => est.cedula === cedula);
  if (index !== -1) {
    const eliminado = estudiantes.splice(index, 1)[0];
    console.log(`Estudiante eliminado: ${eliminado.nombres} ${eliminado.apellidos}`);
  } else {
    console.log(`No se encontró estudiante con la cédula ${cedula}`);
  }
}

    function buscarPorCedula(cedulaBuscada) {
        const estudianteEncontrado = estudiantes.find(estudiante => estudiante.cedula === cedulaBuscada); 
        if (estudianteEncontrado) {
            console.log("Estudiante encontrado:");
            console.log(`Cédula: ${estudianteEncontrado.cedula}`);
            console.log(`Nombres: ${estudianteEncontrado.nombres}`);
            console.log(`Apellidos: ${estudianteEncontrado.apellidos}`);
            console.log(`Programa Académico: ${estudianteEncontrado.programas}`);
            console.log(`Promedio: ${estudianteEncontrado.promedio}`);
            return estudianteEncontrado;
        } else {
            console.log(`No se encontró ningún estudiante con la cédula "${cedulaBuscada}".`);
            return null;
        }

    }

   


agregarEstudiante("099876543", "Vera Castillo", "Sofia Valentina", "Psicologia", 9.25);
agregarEstudiante("097654321", "Martinez Lopes", "Carlos Andres", "Contabilidad", 8.1);
agregarEstudiante("097654321", "Rodriguez Sanchez", "Ana Lucia", "Derecho", 8.95);
agregarEstudiante("091234678", "Torres Sanbrazo", "Diego Alejandro", "Arquitectura", 8.52);
agregarEstudiante("099876543", "Vera Castillo", "Sofia Valentina", "Psicologia", 9.25);

listaEstudiantes();
buscarPorCedula("097654321");
actualizarEstudiante("097654321", { promedio: 8.5, programa: "Finanzas" });
eliminarEstudiante("091234678");
listaEstudiantes();

