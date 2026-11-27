/**
 * Definición de tests y pruebas de validación de la entidad rol.
 *
 * @file rol_tests.js
 */

/**
 * Definición de los tests de rol. Cada elemento es
 * [entidad, campo, tag, nº test, descripción, tipo de comprobación, acción, resultado esperado, mensaje].
 *
 * @type {Array<Array<(string|number|boolean)>>}
 */
var rol_def_tests = Array(

    //ADD
    Array("rol", "id_rol", "input", 1, "Cumple tamaño mínimo 1", 'min_size', "ADD", 'id_rol_min_size_ko', "El id del rol es demasiado corto, debe tener al menos longitud 1."),
    Array("rol", "id_rol", "input", 2, "Cumple tamaño máximo 11", 'max_size', "ADD", 'id_rol_max_size_ko', "El id del rol supera el tamaño permitido, debe tener como mucho longitud 11."),
    Array("rol", "id_rol", "input", 3, "Cumple formato: solo números", 'format', "ADD", 'id_rol_format_ko', "El id del rol no cumple el formato correcto, debe contener solo números."),
    Array("rol", "id_rol", "input", 4, "Cumple todas las validaciones", 'valid', "ADD", true, "El id del rol es correcto."),

    Array("rol", "rol_name", "input", 5, "Cumple tamaño mínimo 5", 'min_size', "ADD", 'rol_name_min_size_ko', "El nombre del rol es demasiado corto, debe tener al menos longitud 5."),
    Array("rol", "rol_name", "input", 6, "Cumple tamaño máximo 48", 'max_size', "ADD", 'rol_name_max_size_ko', "El nombre del rol supera el tamaño permitido, debe tener como mucho longitud 48."),
    Array("rol", "rol_name", "input", 7, "Cumple formato: solo letras", 'format', "ADD", 'rol_name_format_ko', "El nombre del rol no cumple el formato correcto, debe contener solo letras."),
    Array("rol", "rol_name", "input", 8, "Cumple todas las validaciones", 'valid', "ADD", true, "El nombre del rol es correcto."),

    Array("rol", "rol_description", "textarea", 9, "Cumple tamaño mínimo 5", 'min_size', "ADD", 'rol_description_min_size_ko', "La descripción del rol es demasiado corta, debe tener al menos longitud 5."),
    Array("rol", "rol_description", "textarea", 10, "Cumple tamaño máximo 200", 'max_size', "ADD", 'rol_description_max_size_ko', "La descripción del rol supera el tamaño permitido, debe tener como mucho longitud 200."),
    Array("rol", "rol_description", "textarea", 11, "Cumple formato: solo letras (incluida la ñ), espacios y signos de puntuación", 'format', "ADD", 'rol_description_format_ko', "La descripción del rol no cumple el formato correcto, debe contener solo letras (incluida la ñ), espacios y signos de puntuación."),
    Array("rol", "rol_description", "textarea", 12, "Cumple todas las validaciones", 'valid', "ADD", true, "La descripción del rol es correcta."),


    //EDIT
    Array("rol", "id_rol", "input", 13, "Cumple tamaño mínimo 1", 'min_size', "EDIT", 'id_rol_min_size_ko', "El id del rol es demasiado corto, debe tener al menos longitud 1."),
    Array("rol", "id_rol", "input", 14, "Cumple tamaño máximo 11", 'max_size', "EDIT", 'id_rol_max_size_ko', "El id del rol supera el tamaño permitido, debe tener como mucho longitud 11."),
    Array("rol", "id_rol", "input", 15, "Cumple formato: solo números", 'format', "EDIT", 'id_rol_format_ko', "El id del rol no cumple el formato correcto, debe contener solo números."),
    Array("rol", "id_rol", "input", 16, "Cumple todas las validaciones", 'valid', "EDIT", true, "El id del rol es correcto."),

    Array("rol", "rol_name", "input", 17, "Cumple tamaño mínimo 5", 'min_size', "EDIT", 'rol_name_min_size_ko', "El nombre del rol es demasiado corto, debe tener al menos longitud 5."),
    Array("rol", "rol_name", "input", 18, "Cumple tamaño máximo 48", 'max_size', "EDIT", 'rol_name_max_size_ko', "El nombre del rol supera el tamaño permitido, debe tener como mucho longitud 48."),
    Array("rol", "rol_name", "input", 19, "Cumple formato: solo letras", 'format', "EDIT", 'rol_name_format_ko', "El nombre del rol no cumple el formato correcto, debe contener solo letras."),
    Array("rol", "rol_name", "input", 20, "Cumple todas las validaciones", 'valid', "EDIT", true, "El nombre del rol es correcto."),

    Array("rol", "rol_description", "textarea", 21, "Cumple tamaño mínimo 5", 'min_size', "EDIT", 'rol_description_min_size_ko', "La descripción del rol es demasiado corta, debe tener al menos longitud 5."),
    Array("rol", "rol_description", "textarea", 22, "Cumple tamaño máximo 200", 'max_size', "EDIT", 'rol_description_max_size_ko', "La descripción del rol supera el tamaño permitido, debe tener como mucho longitud 200."),
    Array("rol", "rol_description", "textarea", 23, "Cumple formato: solo letras (incluida la ñ), espacios y signos de puntuación", 'format', "EDIT", 'rol_description_format_ko', "La descripción del rol no cumple el formato correcto, debe contener solo letras (incluida la ñ), espacios y signos de puntuación."),
    Array("rol", "rol_description", "textarea", 24, "Cumple todas las validaciones", 'valid', "EDIT", true, "La descripción del rol es correcta."),


    //SEARCH
    Array("rol", "id_rol", "input", 25, "Cumple tamaño máximo 11", 'max_size', "SEARCH", 'id_rol_max_size_ko', "El id del rol supera el tamaño permitido, debe tener como mucho longitud 11."),
    Array("rol", "id_rol", "input", 26, "Cumple formato: solo números", 'format', "SEARCH", 'id_rol_format_ko', "El id del rol no cumple el formato correcto, debe contener solo números."),
    Array("rol", "id_rol", "input", 27, "Cumple todas las validaciones", 'valid', "SEARCH", true, "El id del rol es correcto."),

    Array("rol", "rol_name", "input", 28, "Cumple tamaño máximo 48", 'max_size', "SEARCH", 'rol_name_max_size_ko', "El nombre del rol supera el tamaño permitido, debe tener como mucho longitud 48."),
    Array("rol", "rol_name", "input", 29, "Cumple formato: solo letras", 'format', "SEARCH", 'rol_name_format_ko', "El nombre del rol no cumple el formato correcto, debe contener solo letras."),
    Array("rol", "rol_name", "input", 30, "Cumple todas las validaciones", 'valid', "SEARCH", true, "El nombre del rol es correcto."),

    Array("rol", "rol_description", "textarea", 31, "Cumple tamaño máximo 200", 'max_size', "SEARCH", 'rol_description_max_size_ko', "La descripción del rol supera el tamaño permitido, debe tener como mucho longitud 200."),
    Array("rol", "rol_description", "textarea", 32, "Cumple formato: solo letras (incluida la ñ), espacios y signos de puntuación", 'format', "SEARCH", 'rol_description_format_ko', "La descripción del rol no cumple el formato correcto, debe contener solo letras (incluida la ñ), espacios y signos de puntuación."),
    Array("rol", "rol_description", "textarea", 33, "Cumple todas las validaciones", 'valid', "SEARCH", true, "La descripción del rol es correcta.")
);

/**
 * Pruebas de rol. Cada elemento es
 * [entidad, campo, nº test, nº prueba, acción, valores de prueba, resultado esperado].
 *
 * @type {Array<Array<(string|number|Object|boolean)>>}
 */
var rol_pruebas = Array(

    //ADD
    Array("rol", "id_rol", 1, 1, "ADD", {id_rol: ""}, 'id_rol_min_size_ko'),
    Array("rol", "id_rol", 1, 2, "ADD", {id_rol: "3"}, true),
    Array("rol", "id_rol", 2, 3, "ADD", {id_rol: "123456789012"}, 'id_rol_max_size_ko'),
    Array("rol", "id_rol", 2, 4, "ADD", {id_rol: "12345678901"}, true),
    Array("rol", "id_rol", 3, 5, "ADD", {id_rol: "3a"}, 'id_rol_format_ko'),
    Array("rol", "id_rol", 3, 6, "ADD", {id_rol: "3"}, true),
    Array("rol", "id_rol", 4, 7, "ADD", {id_rol: "3"}, true),

    Array("rol", "rol_name", 5, 8, "ADD", {rol_name: "Prof"}, 'rol_name_min_size_ko'),
    Array("rol", "rol_name", 5, 9, "ADD", {rol_name: "Profe"}, true),
    Array("rol", "rol_name", 6, 10, "ADD", {rol_name: "ProfesorAlumnoAdministradorSecretarioProfesorAlus"}, 'rol_name_max_size_ko'),
    Array("rol", "rol_name", 6, 11, "ADD", {rol_name: "ProfesorAlumnoAdministradorSecretarioProfesorAlu"}, true),
    Array("rol", "rol_name", 7, 12, "ADD", {rol_name: "Profesor1"}, 'rol_name_format_ko'),
    Array("rol", "rol_name", 7, 13, "ADD", {rol_name: "Profesor"}, true),
    Array("rol", "rol_name", 8, 14, "ADD", {rol_name: "Profesor"}, true),

    Array("rol", "rol_description", 9, 15, "ADD", {rol_description: "Rol"}, 'rol_description_min_size_ko'),
    Array("rol", "rol_description", 9, 16, "ADD", {rol_description: "Roles"}, true),
    Array("rol", "rol_description", 10, 17, "ADD", {rol_description: "Rol de los profesores del centro: pueden consultar los datos de las personas, gestionar acciones y funcionalidades que tienen asignadas y modificar su propia informacion, sin poder borrar usuarios....."}, 'rol_description_max_size_ko'),
    Array("rol", "rol_description", 10, 18, "ADD", {rol_description: "Rol de los profesores del centro: pueden consultar los datos de las personas, gestionar acciones y funcionalidades que tienen asignadas y modificar su propia informacion, sin poder borrar usuarios...."}, true),
    Array("rol", "rol_description", 11, 19, "ADD", {rol_description: "Rol de los 2 profesores del centro."}, 'rol_description_format_ko'),
    Array("rol", "rol_description", 11, 20, "ADD", {rol_description: "Rol de los profesores del centro."}, true),
    Array("rol", "rol_description", 12, 21, "ADD", {rol_description: "Rol de los profesores del centro."}, true),


    //EDIT
    Array("rol", "id_rol", 13, 22, "EDIT", {id_rol: ""}, 'id_rol_min_size_ko'),
    Array("rol", "id_rol", 13, 23, "EDIT", {id_rol: "3"}, true),
    Array("rol", "id_rol", 14, 24, "EDIT", {id_rol: "123456789012"}, 'id_rol_max_size_ko'),
    Array("rol", "id_rol", 14, 25, "EDIT", {id_rol: "12345678901"}, true),
    Array("rol", "id_rol", 15, 26, "EDIT", {id_rol: "3a"}, 'id_rol_format_ko'),
    Array("rol", "id_rol", 15, 27, "EDIT", {id_rol: "3"}, true),
    Array("rol", "id_rol", 16, 28, "EDIT", {id_rol: "3"}, true),

    Array("rol", "rol_name", 17, 29, "EDIT", {rol_name: "Prof"}, 'rol_name_min_size_ko'),
    Array("rol", "rol_name", 17, 30, "EDIT", {rol_name: "Profe"}, true),
    Array("rol", "rol_name", 18, 31, "EDIT", {rol_name: "ProfesorAlumnoAdministradorSecretarioProfesorAlus"}, 'rol_name_max_size_ko'),
    Array("rol", "rol_name", 18, 32, "EDIT", {rol_name: "ProfesorAlumnoAdministradorSecretarioProfesorAlu"}, true),
    Array("rol", "rol_name", 19, 33, "EDIT", {rol_name: "Profesor1"}, 'rol_name_format_ko'),
    Array("rol", "rol_name", 19, 34, "EDIT", {rol_name: "Profesor"}, true),
    Array("rol", "rol_name", 20, 35, "EDIT", {rol_name: "Profesor"}, true),

    Array("rol", "rol_description", 21, 36, "EDIT", {rol_description: "Rol"}, 'rol_description_min_size_ko'),
    Array("rol", "rol_description", 21, 37, "EDIT", {rol_description: "Roles"}, true),
    Array("rol", "rol_description", 22, 38, "EDIT", {rol_description: "Rol de los profesores del centro: pueden consultar los datos de las personas, gestionar acciones y funcionalidades que tienen asignadas y modificar su propia informacion, sin poder borrar usuarios....."}, 'rol_description_max_size_ko'),
    Array("rol", "rol_description", 22, 39, "EDIT", {rol_description: "Rol de los profesores del centro: pueden consultar los datos de las personas, gestionar acciones y funcionalidades que tienen asignadas y modificar su propia informacion, sin poder borrar usuarios...."}, true),
    Array("rol", "rol_description", 23, 40, "EDIT", {rol_description: "Rol de los 2 profesores del centro."}, 'rol_description_format_ko'),
    Array("rol", "rol_description", 23, 41, "EDIT", {rol_description: "Rol de los profesores del centro."}, true),
    Array("rol", "rol_description", 24, 42, "EDIT", {rol_description: "Rol de los profesores del centro."}, true),


    //SEARCH
    Array("rol", "id_rol", 25, 43, "SEARCH", {id_rol: "123456789012"}, 'id_rol_max_size_ko'),
    Array("rol", "id_rol", 25, 44, "SEARCH", {id_rol: "12345678901"}, true),
    Array("rol", "id_rol", 26, 45, "SEARCH", {id_rol: "3a"}, 'id_rol_format_ko'),
    Array("rol", "id_rol", 26, 46, "SEARCH", {id_rol: "3"}, true),
    Array("rol", "id_rol", 27, 47, "SEARCH", {id_rol: "3"}, true),

    Array("rol", "rol_name", 28, 48, "SEARCH", {rol_name: "ProfesorAlumnoAdministradorSecretarioProfesorAlus"}, 'rol_name_max_size_ko'),
    Array("rol", "rol_name", 28, 49, "SEARCH", {rol_name: "ProfesorAlumnoAdministradorSecretarioProfesorAlu"}, true),
    Array("rol", "rol_name", 29, 50, "SEARCH", {rol_name: "Profesor1"}, 'rol_name_format_ko'),
    Array("rol", "rol_name", 29, 51, "SEARCH", {rol_name: "Profesor"}, true),
    Array("rol", "rol_name", 30, 52, "SEARCH", {rol_name: "Profesor"}, true),

    Array("rol", "rol_description", 31, 53, "SEARCH", {rol_description: "Rol de los profesores del centro: pueden consultar los datos de las personas, gestionar acciones y funcionalidades que tienen asignadas y modificar su propia informacion, sin poder borrar usuarios....."}, 'rol_description_max_size_ko'),
    Array("rol", "rol_description", 31, 54, "SEARCH", {rol_description: "Rol de los profesores del centro: pueden consultar los datos de las personas, gestionar acciones y funcionalidades que tienen asignadas y modificar su propia informacion, sin poder borrar usuarios...."}, true),
    Array("rol", "rol_description", 32, 55, "SEARCH", {rol_description: "Rol de los 2 profesores del centro."}, 'rol_description_format_ko'),
    Array("rol", "rol_description", 32, 56, "SEARCH", {rol_description: "Rol de los profesores del centro."}, true),
    Array("rol", "rol_description", 33, 57, "SEARCH", {rol_description: "Rol de los profesores del centro."}, true)
);