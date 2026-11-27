/**
 * Definición de tests y pruebas de validación de la entidad accion.
 *
 * @file accion_tests.js
 */

/**
 * Definición de los tests de accion. Cada elemento es
 * [entidad, campo, tag, nº test, descripción, tipo de comprobación, acción, resultado esperado, mensaje].
 *
 * @type {Array<Array<(string|number|boolean)>>}
 */
var accion_def_tests = Array(

    //ADD
    Array("accion", "id_accion", "input", 1, "Cumple tamaño mínimo 1", 'min_size', "ADD", 'id_accion_min_size_ko', "El id de la acción es demasiado corto, debe tener al menos longitud 1."),
    Array("accion", "id_accion", "input", 2, "Cumple tamaño máximo 11", 'max_size', "ADD", 'id_accion_max_size_ko', "El id de la acción supera el tamaño permitido, debe tener como mucho longitud 11."),
    Array("accion", "id_accion", "input", 3, "Cumple formato: solo números", 'format', "ADD", 'id_accion_format_ko', "El id de la acción no cumple el formato correcto, debe contener solo números."),
    Array("accion", "id_accion", "input", 4, "Cumple todas las validaciones", 'valid', "ADD", true, "El id de la acción es correcto."),

    Array("accion", "nombre_accion", "input", 5, "Cumple tamaño mínimo 5", 'min_size', "ADD", 'nombre_accion_min_size_ko', "El nombre de la acción es demasiado corto, debe tener al menos longitud 5."),
    Array("accion", "nombre_accion", "input", 6, "Cumple tamaño máximo 48", 'max_size', "ADD", 'nombre_accion_max_size_ko', "El nombre de la acción supera el tamaño permitido, debe tener como mucho longitud 48."),
    Array("accion", "nombre_accion", "input", 7, "Cumple formato: solo letras (incluida la ñ)", 'format', "ADD", 'nombre_accion_format_ko', "El nombre de la acción no cumple el formato correcto, debe contener solo letras (incluida la ñ)."),
    Array("accion", "nombre_accion", "input", 8, "Cumple todas las validaciones", 'valid', "ADD", true, "El nombre de la acción es correcto."),

    Array("accion", "descrip_accion", "textarea", 9, "Cumple tamaño mínimo 5", 'min_size', "ADD", 'descrip_accion_min_size_ko', "La descripción de la acción es demasiado corta, debe tener al menos longitud 5."),
    Array("accion", "descrip_accion", "textarea", 10, "Cumple tamaño máximo 200", 'max_size', "ADD", 'descrip_accion_max_size_ko', "La descripción de la acción supera el tamaño permitido, debe tener como mucho longitud 200."),
    Array("accion", "descrip_accion", "textarea", 11, "Cumple formato: solo letras (incluida la ñ), espacios y signos de puntuación", 'format', "ADD", 'descrip_accion_format_ko', "La descripción de la acción no cumple el formato correcto, debe contener solo letras (incluida la ñ), espacios y signos de puntuación."),
    Array("accion", "descrip_accion", "textarea", 12, "Cumple todas las validaciones", 'valid', "ADD", true, "La descripción de la acción es correcta."),


    //EDIT
    Array("accion", "id_accion", "input", 13, "Cumple tamaño mínimo 1", 'min_size', "EDIT", 'id_accion_min_size_ko', "El id de la acción es demasiado corto, debe tener al menos longitud 1."),
    Array("accion", "id_accion", "input", 14, "Cumple tamaño máximo 11", 'max_size', "EDIT", 'id_accion_max_size_ko', "El id de la acción supera el tamaño permitido, debe tener como mucho longitud 11."),
    Array("accion", "id_accion", "input", 15, "Cumple formato: solo números", 'format', "EDIT", 'id_accion_format_ko', "El id de la acción no cumple el formato correcto, debe contener solo números."),
    Array("accion", "id_accion", "input", 16, "Cumple todas las validaciones", 'valid', "EDIT", true, "El id de la acción es correcto."),

    Array("accion", "nombre_accion", "input", 17, "Cumple tamaño mínimo 5", 'min_size', "EDIT", 'nombre_accion_min_size_ko', "El nombre de la acción es demasiado corto, debe tener al menos longitud 5."),
    Array("accion", "nombre_accion", "input", 18, "Cumple tamaño máximo 48", 'max_size', "EDIT", 'nombre_accion_max_size_ko', "El nombre de la acción supera el tamaño permitido, debe tener como mucho longitud 48."),
    Array("accion", "nombre_accion", "input", 19, "Cumple formato: solo letras (incluida la ñ)", 'format', "EDIT", 'nombre_accion_format_ko', "El nombre de la acción no cumple el formato correcto, debe contener solo letras (incluida la ñ)."),
    Array("accion", "nombre_accion", "input", 20, "Cumple todas las validaciones", 'valid', "EDIT", true, "El nombre de la acción es correcto."),

    Array("accion", "descrip_accion", "textarea", 21, "Cumple tamaño mínimo 5", 'min_size', "EDIT", 'descrip_accion_min_size_ko', "La descripción de la acción es demasiado corta, debe tener al menos longitud 5."),
    Array("accion", "descrip_accion", "textarea", 22, "Cumple tamaño máximo 200", 'max_size', "EDIT", 'descrip_accion_max_size_ko', "La descripción de la acción supera el tamaño permitido, debe tener como mucho longitud 200."),
    Array("accion", "descrip_accion", "textarea", 23, "Cumple formato: solo letras (incluida la ñ), espacios y signos de puntuación", 'format', "EDIT", 'descrip_accion_format_ko', "La descripción de la acción no cumple el formato correcto, debe contener solo letras (incluida la ñ), espacios y signos de puntuación."),
    Array("accion", "descrip_accion", "textarea", 24, "Cumple todas las validaciones", 'valid', "EDIT", true, "La descripción de la acción es correcta."),


    //SEARCH
    Array("accion", "id_accion", "input", 25, "Cumple tamaño máximo 11", 'max_size', "SEARCH", 'id_accion_max_size_ko', "El id de la acción supera el tamaño permitido, debe tener como mucho longitud 11."),
    Array("accion", "id_accion", "input", 26, "Cumple formato: solo números", 'format', "SEARCH", 'id_accion_format_ko', "El id de la acción no cumple el formato correcto, debe contener solo números."),
    Array("accion", "id_accion", "input", 27, "Cumple todas las validaciones", 'valid', "SEARCH", true, "El id de la acción es correcto."),

    Array("accion", "nombre_accion", "input", 28, "Cumple tamaño máximo 48", 'max_size', "SEARCH", 'nombre_accion_max_size_ko', "El nombre de la acción supera el tamaño permitido, debe tener como mucho longitud 48."),
    Array("accion", "nombre_accion", "input", 29, "Cumple formato: solo letras (incluida la ñ)", 'format', "SEARCH", 'nombre_accion_format_ko', "El nombre de la acción no cumple el formato correcto, debe contener solo letras (incluida la ñ)."),
    Array("accion", "nombre_accion", "input", 30, "Cumple todas las validaciones", 'valid', "SEARCH", true, "El nombre de la acción es correcto."),

    Array("accion", "descrip_accion", "textarea", 31, "Cumple tamaño máximo 200", 'max_size', "SEARCH", 'descrip_accion_max_size_ko', "La descripción de la acción supera el tamaño permitido, debe tener como mucho longitud 200."),
    Array("accion", "descrip_accion", "textarea", 32, "Cumple formato: solo letras (incluida la ñ), espacios y signos de puntuación", 'format', "SEARCH", 'descrip_accion_format_ko', "La descripción de la acción no cumple el formato correcto, debe contener solo letras (incluida la ñ), espacios y signos de puntuación."),
    Array("accion", "descrip_accion", "textarea", 33, "Cumple todas las validaciones", 'valid', "SEARCH", true, "La descripción de la acción es correcta.")
);

/**
 * Pruebas de accion. Cada elemento es
 * [entidad, campo, nº test, nº prueba, acción, valores de prueba, resultado esperado].
 *
 * @type {Array<Array<(string|number|Object|boolean)>>}
 */
var accion_pruebas = Array(

    //ADD
    Array("accion", "id_accion", 1, 1, "ADD", {id_accion: ""}, 'id_accion_min_size_ko'),
    Array("accion", "id_accion", 1, 2, "ADD", {id_accion: "2"}, true),
    Array("accion", "id_accion", 2, 3, "ADD", {id_accion: "123456789012"}, 'id_accion_max_size_ko'),
    Array("accion", "id_accion", 2, 4, "ADD", {id_accion: "12345678901"}, true),
    Array("accion", "id_accion", 3, 5, "ADD", {id_accion: "25a"}, 'id_accion_format_ko'),
    Array("accion", "id_accion", 3, 6, "ADD", {id_accion: "25"}, true),
    Array("accion", "id_accion", 4, 7, "ADD", {id_accion: "25"}, true),

    Array("accion", "nombre_accion", 5, 8, "ADD", {nombre_accion: "Añad"}, 'nombre_accion_min_size_ko'),
    Array("accion", "nombre_accion", 5, 9, "ADD", {nombre_accion: "Añadi"}, true),
    Array("accion", "nombre_accion", 6, 10, "ADD", {nombre_accion: "AñadirModificarBorrarConsultarBuscarListarAñadirs"}, 'nombre_accion_max_size_ko'),
    Array("accion", "nombre_accion", 6, 11, "ADD", {nombre_accion: "AñadirModificarBorrarConsultarBuscarListarAñadir"}, true),
    Array("accion", "nombre_accion", 7, 12, "ADD", {nombre_accion: "Añadir2"}, 'nombre_accion_format_ko'),
    Array("accion", "nombre_accion", 7, 13, "ADD", {nombre_accion: "Añadir"}, true),
    Array("accion", "nombre_accion", 8, 14, "ADD", {nombre_accion: "Añadir"}, true),

    Array("accion", "descrip_accion", 9, 15, "ADD", {descrip_accion: "Perm"}, 'descrip_accion_min_size_ko'),
    Array("accion", "descrip_accion", 9, 16, "ADD", {descrip_accion: "Permi"}, true),
    Array("accion", "descrip_accion", 10, 17, "ADD", {descrip_accion: "Permite añadir un elemento nuevo al sistema rellenando los campos del formulario; antes de guardarlo se comprueba que los datos son correctos y, si alguno no lo es, se muestra un aviso al usuario......"}, 'descrip_accion_max_size_ko'),
    Array("accion", "descrip_accion", 10, 18, "ADD", {descrip_accion: "Permite añadir un elemento nuevo al sistema rellenando los campos del formulario; antes de guardarlo se comprueba que los datos son correctos y, si alguno no lo es, se muestra un aviso al usuario....."}, true),
    Array("accion", "descrip_accion", 11, 19, "ADD", {descrip_accion: "Permite añadir 1 elemento nuevo."}, 'descrip_accion_format_ko'),
    Array("accion", "descrip_accion", 11, 20, "ADD", {descrip_accion: "Permite añadir un elemento nuevo."}, true),
    Array("accion", "descrip_accion", 12, 21, "ADD", {descrip_accion: "Permite añadir un elemento nuevo."}, true),


    //EDIT
    Array("accion", "id_accion", 13, 22, "EDIT", {id_accion: ""}, 'id_accion_min_size_ko'),
    Array("accion", "id_accion", 13, 23, "EDIT", {id_accion: "2"}, true),
    Array("accion", "id_accion", 14, 24, "EDIT", {id_accion: "123456789012"}, 'id_accion_max_size_ko'),
    Array("accion", "id_accion", 14, 25, "EDIT", {id_accion: "12345678901"}, true),
    Array("accion", "id_accion", 15, 26, "EDIT", {id_accion: "25a"}, 'id_accion_format_ko'),
    Array("accion", "id_accion", 15, 27, "EDIT", {id_accion: "25"}, true),
    Array("accion", "id_accion", 16, 28, "EDIT", {id_accion: "25"}, true),

    Array("accion", "nombre_accion", 17, 29, "EDIT", {nombre_accion: "Añad"}, 'nombre_accion_min_size_ko'),
    Array("accion", "nombre_accion", 17, 30, "EDIT", {nombre_accion: "Añadi"}, true),
    Array("accion", "nombre_accion", 18, 31, "EDIT", {nombre_accion: "AñadirModificarBorrarConsultarBuscarListarAñadirs"}, 'nombre_accion_max_size_ko'),
    Array("accion", "nombre_accion", 18, 32, "EDIT", {nombre_accion: "AñadirModificarBorrarConsultarBuscarListarAñadir"}, true),
    Array("accion", "nombre_accion", 19, 33, "EDIT", {nombre_accion: "Añadir2"}, 'nombre_accion_format_ko'),
    Array("accion", "nombre_accion", 19, 34, "EDIT", {nombre_accion: "Añadir"}, true),
    Array("accion", "nombre_accion", 20, 35, "EDIT", {nombre_accion: "Añadir"}, true),

    Array("accion", "descrip_accion", 21, 36, "EDIT", {descrip_accion: "Perm"}, 'descrip_accion_min_size_ko'),
    Array("accion", "descrip_accion", 21, 37, "EDIT", {descrip_accion: "Permi"}, true),
    Array("accion", "descrip_accion", 22, 38, "EDIT", {descrip_accion: "Permite añadir un elemento nuevo al sistema rellenando los campos del formulario; antes de guardarlo se comprueba que los datos son correctos y, si alguno no lo es, se muestra un aviso al usuario......"}, 'descrip_accion_max_size_ko'),
    Array("accion", "descrip_accion", 22, 39, "EDIT", {descrip_accion: "Permite añadir un elemento nuevo al sistema rellenando los campos del formulario; antes de guardarlo se comprueba que los datos son correctos y, si alguno no lo es, se muestra un aviso al usuario....."}, true),
    Array("accion", "descrip_accion", 23, 40, "EDIT", {descrip_accion: "Permite añadir 1 elemento nuevo."}, 'descrip_accion_format_ko'),
    Array("accion", "descrip_accion", 23, 41, "EDIT", {descrip_accion: "Permite añadir un elemento nuevo."}, true),
    Array("accion", "descrip_accion", 24, 42, "EDIT", {descrip_accion: "Permite añadir un elemento nuevo."}, true),


    //SEARCH
    Array("accion", "id_accion", 25, 43, "SEARCH", {id_accion: "123456789012"}, 'id_accion_max_size_ko'),
    Array("accion", "id_accion", 25, 44, "SEARCH", {id_accion: "12345678901"}, true),
    Array("accion", "id_accion", 26, 45, "SEARCH", {id_accion: "25a"}, 'id_accion_format_ko'),
    Array("accion", "id_accion", 26, 46, "SEARCH", {id_accion: "25"}, true),
    Array("accion", "id_accion", 27, 47, "SEARCH", {id_accion: "25"}, true),

    Array("accion", "nombre_accion", 28, 48, "SEARCH", {nombre_accion: "AñadirModificarBorrarConsultarBuscarListarAñadirs"}, 'nombre_accion_max_size_ko'),
    Array("accion", "nombre_accion", 28, 49, "SEARCH", {nombre_accion: "AñadirModificarBorrarConsultarBuscarListarAñadir"}, true),
    Array("accion", "nombre_accion", 29, 50, "SEARCH", {nombre_accion: "Añadir2"}, 'nombre_accion_format_ko'),
    Array("accion", "nombre_accion", 29, 51, "SEARCH", {nombre_accion: "Añadir"}, true),
    Array("accion", "nombre_accion", 30, 52, "SEARCH", {nombre_accion: "Añadir"}, true),

    Array("accion", "descrip_accion", 31, 53, "SEARCH", {descrip_accion: "Permite añadir un elemento nuevo al sistema rellenando los campos del formulario; antes de guardarlo se comprueba que los datos son correctos y, si alguno no lo es, se muestra un aviso al usuario......"}, 'descrip_accion_max_size_ko'),
    Array("accion", "descrip_accion", 31, 54, "SEARCH", {descrip_accion: "Permite añadir un elemento nuevo al sistema rellenando los campos del formulario; antes de guardarlo se comprueba que los datos son correctos y, si alguno no lo es, se muestra un aviso al usuario....."}, true),
    Array("accion", "descrip_accion", 32, 55, "SEARCH", {descrip_accion: "Permite añadir 1 elemento nuevo."}, 'descrip_accion_format_ko'),
    Array("accion", "descrip_accion", 32, 56, "SEARCH", {descrip_accion: "Permite añadir un elemento nuevo."}, true),
    Array("accion", "descrip_accion", 33, 57, "SEARCH", {descrip_accion: "Permite añadir un elemento nuevo."}, true)
);