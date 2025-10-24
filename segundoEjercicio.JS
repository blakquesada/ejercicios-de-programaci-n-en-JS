const biblioteca=[];

function agregarLibro(titulo, autor, anioPublicacion, isbn){
    const nuevoLibro={
        titulo,
        autor,
        anioPublicacion,
        isbn
    };
    biblioteca.push(nuevoLibro);
   console.log(`Libro agregado: "${titulo}" por ${autor}`);

}
function listaLibros(){
    if(biblioteca.length===0){
        console.log("La biblioteca está vacía.");
        return;
    }
    console.log("Libros en la biblioteca:");
    biblioteca.forEach((libro, index) => {
        console.log(`${index + 1}. Título: ${libro.titulo}, Autor: ${libro.autor}, Año de Publicación: ${libro.añoPublicacion}, ISBN: ${libro.isbn}`);
    });
}

function buscarPorTitulo(tituloBuscado) {
  const resultados = biblioteca.filter(libro =>
    libro.titulo.toLowerCase().includes(tituloBuscado.toLowerCase())
  );
if(resultados.length > 0) {
    console.log(`Se encontraron ${resultados.length} libro(s) con el título que contiene "${tituloBuscado}":`);
    resultados.forEach((libro, index) => {
        console.log(`${index + 1}. Título: ${libro.titulo}, Autor: ${libro.autor}, Año de Publicación: ${libro.añoPublicacion}, ISBN: ${libro.isbn}`);
    });

}else {
    console.log(`No se encontraron libros con el título que contiene "${tituloBuscado}".`);
}
}

function buscarPorAutor(autorBuscado) {
  const resultados = biblioteca.filter(libro =>
    libro.autor.toLowerCase().includes(autorBuscado.toLowerCase())
  );

  if (resultados.length > 0) {
    console.log(`Se encontraron ${resultados.length} libro(s) del autor "${autorBuscado}":`);
    resultados.forEach((libro, index) => {
      console.log(`${index + 1}. Título: ${libro.titulo}, Año: ${libro.añoPublicacion}, ISBN: ${libro.isbn}`);
    });
  } else {
    console.log(`No se encontraron libros del autor "${autorBuscado}".`);
  }

  return resultados;
}


agregarLibro("Cien años de soledad", "Gabriel García Márquez", 1967, "978-0307474728");
agregarLibro("El amor en los tiempos del cólera", "Gabriel García Márquez", 1985, "978-0307389732");
agregarLibro("Rayuela", "Julio Cortázar", 1963, "978-8437604947");

listaLibros();
buscarPorTitulo("amor");
buscarPorAutor("cortázar");

