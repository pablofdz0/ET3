/**
 * Definición de tests y pruebas de validación de la entidad funcionalidad.
 *
 * @file funcionalidad_tests.js
 */

/**
 * Definición de los tests de funcionalidad. Cada elemento es
 * [entidad, campo, tag, nº test, descripción, tipo de comprobación, acción, resultado esperado, mensaje].
 *
 * @type {Array<Array<(string|number|boolean)>>}
 */
var funcionalidad_def_tests = Array(

    //ADD
    Array("funcionalidad", "id_funcionalidad", "input", 1, "Cumple tamaño mínimo 1", 'min_size', "ADD", 'id_funcionalidad_min_size_ko', "El id de la funcionalidad es demasiado corto, debe tener al menos longitud 1."),
    Array("funcionalidad", "id_funcionalidad", "input", 2, "Cumple tamaño máximo 11", 'max_size', "ADD", 'id_funcionalidad_max_size_ko', "El id de la funcionalidad supera el tamaño permitido, debe tener como mucho longitud 11."),
    Array("funcionalidad", "id_funcionalidad", "input", 3, "Cumple formato: solo números", 'format', "ADD", 'id_funcionalidad_format_ko', "El id de la funcionalidad no cumple el formato correcto, debe contener solo números."),
    Array("funcionalidad", "id_funcionalidad", "input", 4, "Cumple todas las validaciones", 'valid', "ADD", true, "El id de la funcionalidad es correcto."),

    Array("funcionalidad", "nombre_funcionalidad", "input", 5, "Cumple tamaño mínimo 5", 'min_size', "ADD", 'nombre_funcionalidad_min_size_ko', "El nombre de la funcionalidad es demasiado corto, debe tener al menos longitud 5."),
    Array("funcionalidad", "nombre_funcionalidad", "input", 6, "Cumple tamaño máximo 48", 'max_size', "ADD", 'nombre_funcionalidad_max_size_ko', "El nombre de la funcionalidad supera el tamaño permitido, debe tener como mucho longitud 48."),
    Array("funcionalidad", "nombre_funcionalidad", "input", 7, "Cumple formato: solo letras (incluida la ñ)", 'format', "ADD", 'nombre_funcionalidad_format_ko', "El nombre de la funcionalidad no cumple el formato correcto, debe contener solo letras (incluida la ñ)."),
    Array("funcionalidad", "nombre_funcionalidad", "input", 8, "Cumple todas las validaciones", 'valid', "ADD", true, "El nombre de la funcionalidad es correcto."),

    Array("funcionalidad", "descrip_funcionalidad", "textarea", 9, "Cumple tamaño mínimo 5", 'min_size', "ADD", 'descrip_funcionalidad_min_size_ko', "La descripción de la funcionalidad es demasiado corta, debe tener al menos longitud 5."),
    Array("funcionalidad", "descrip_funcionalidad", "textarea", 10, "Cumple tamaño máximo 200", 'max_size', "ADD", 'descrip_funcionalidad_max_size_ko', "La descripción de la funcionalidad supera el tamaño permitido, debe tener como mucho longitud 200."),
    Array("funcionalidad", "descrip_funcionalidad", "textarea", 11, "Cumple formato: solo letras (incluida la ñ), espacios y signos de puntuación", 'format', "ADD", 'descrip_funcionalidad_format_ko', "La descripción de la funcionalidad no cumple el formato correcto, debe contener solo letras (incluida la ñ), espacios y signos de puntuación."),
    Array("funcionalidad", "descrip_funcionalidad", "textarea", 12, "Cumple todas las validaciones", 'valid', "ADD", true, "La descripción de la funcionalidad es correcta."),


    //EDIT
    Array("funcionalidad", "id_funcionalidad", "input", 13, "Cumple tamaño mínimo 1", 'min_size', "EDIT", 'id_funcionalidad_min_size_ko', "El id de la funcionalidad es demasiado corto, debe tener al menos longitud 1."),
    Array("funcionalidad", "id_funcionalidad", "input", 14, "Cumple tamaño máximo 11", 'max_size', "EDIT", 'id_funcionalidad_max_size_ko', "El id de la funcionalidad supera el tamaño permitido, debe tener como mucho longitud 11."),
    Array("funcionalidad", "id_funcionalidad", "input", 15, "Cumple formato: solo números", 'format', "EDIT", 'id_funcionalidad_format_ko', "El id de la funcionalidad no cumple el formato correcto, debe contener solo números."),
    Array("funcionalidad", "id_funcionalidad", "input", 16, "Cumple todas las validaciones", 'valid', "EDIT", true, "El id de la funcionalidad es correcto."),

    Array("funcionalidad", "nombre_funcionalidad", "input", 17, "Cumple tamaño mínimo 5", 'min_size', "EDIT", 'nombre_funcionalidad_min_size_ko', "El nombre de la funcionalidad es demasiado corto, debe tener al menos longitud 5."),
    Array("funcionalidad", "nombre_funcionalidad", "input", 18, "Cumple tamaño máximo 48", 'max_size', "EDIT", 'nombre_funcionalidad_max_size_ko', "El nombre de la funcionalidad supera el tamaño permitido, debe tener como mucho longitud 48."),
    Array("funcionalidad", "nombre_funcionalidad", "input", 19, "Cumple formato: solo letras (incluida la ñ)", 'format', "EDIT", 'nombre_funcionalidad_format_ko', "El nombre de la funcionalidad no cumple el formato correcto, debe contener solo letras (incluida la ñ)."),
    Array("funcionalidad", "nombre_funcionalidad", "input", 20, "Cumple todas las validaciones", 'valid', "EDIT", true, "El nombre de la funcionalidad es correcto."),

    Array("funcionalidad", "descrip_funcionalidad", "textarea", 21, "Cumple tamaño mínimo 5", 'min_size', "EDIT", 'descrip_funcionalidad_min_size_ko', "La descripción de la funcionalidad es demasiado corta, debe tener al menos longitud 5."),
    Array("funcionalidad", "descrip_funcionalidad", "textarea", 22, "Cumple tamaño máximo 200", 'max_size', "EDIT", 'descrip_funcionalidad_max_size_ko', "La descripción de la funcionalidad supera el tamaño permitido, debe tener como mucho longitud 200."),
    Array("funcionalidad", "descrip_funcionalidad", "textarea", 23, "Cumple formato: solo letras (incluida la ñ), espacios y signos de puntuación", 'format', "EDIT", 'descrip_funcionalidad_format_ko', "La descripción de la funcionalidad no cumple el formato correcto, debe contener solo letras (incluida la ñ), espacios y signos de puntuación."),
    Array("funcionalidad", "descrip_funcionalidad", "textarea", 24, "Cumple todas las validaciones", 'valid', "EDIT", true, "La descripción de la funcionalidad es correcta."),


    //SEARCH
    Array("funcionalidad", "id_funcionalidad", "input", 25, "Cumple tamaño máximo 11", 'max_size', "SEARCH", 'id_funcionalidad_max_size_ko', "El id de la funcionalidad supera el tamaño permitido, debe tener como mucho longitud 11."),
    Array("funcionalidad", "id_funcionalidad", "input", 26, "Cumple formato: solo números", 'format', "SEARCH", 'id_funcionalidad_format_ko', "El id de la funcionalidad no cumple el formato correcto, debe contener solo números."),
    Array("funcionalidad", "id_funcionalidad", "input", 27, "Cumple todas las validaciones", 'valid', "SEARCH", true, "El id de la funcionalidad es correcto."),

    Array("funcionalidad", "nombre_funcionalidad", "input", 28, "Cumple tamaño máximo 48", 'max_size', "SEARCH", 'nombre_funcionalidad_max_size_ko', "El nombre de la funcionalidad supera el tamaño permitido, debe tener como mucho longitud 48."),
    Array("funcionalidad", "nombre_funcionalidad", "input", 29, "Cumple formato: solo letras (incluida la ñ)", 'format', "SEARCH", 'nombre_funcionalidad_format_ko', "El nombre de la funcionalidad no cumple el formato correcto, debe contener solo letras (incluida la ñ)."),
    Array("funcionalidad", "nombre_funcionalidad", "input", 30, "Cumple todas las validaciones", 'valid', "SEARCH", true, "El nombre de la funcionalidad es correcto."),

    Array("funcionalidad", "descrip_funcionalidad", "textarea", 31, "Cumple tamaño máximo 200", 'max_size', "SEARCH", 'descrip_funcionalidad_max_size_ko', "La descripción de la funcionalidad supera el tamaño permitido, debe tener como mucho longitud 200."),
    Array("funcionalidad", "descrip_funcionalidad", "textarea", 32, "Cumple formato: solo letras (incluida la ñ), espacios y signos de puntuación", 'format', "SEARCH", 'descrip_funcionalidad_format_ko', "La descripción de la funcionalidad no cumple el formato correcto, debe contener solo letras (incluida la ñ), espacios y signos de puntuación."),
    Array("funcionalidad", "descrip_funcionalidad", "textarea", 33, "Cumple todas las validaciones", 'valid', "SEARCH", true, "La descripción de la funcionalidad es correcta.")
);

/**
 * Pruebas de funcionalidad. Cada elemento es
 * [entidad, campo, nº test, nº prueba, acción, valores de prueba, resultado esperado].
 *
 * @type {Array<Array<(string|number|Object|boolean)>>}
 */
var funcionalidad_pruebas = Array(

    //ADD
    Array("funcionalidad", "id_funcionalidad", 1, 1, "ADD", {id_funcionalidad: ""}, 'id_funcionalidad_min_size_ko'),
    Array("funcionalidad", "id_funcionalidad", 1, 2, "ADD", {id_funcionalidad: "1"}, true),
    Array("funcionalidad", "id_funcionalidad", 2, 3, "ADD", {id_funcionalidad: "123456789012"}, 'id_funcionalidad_max_size_ko'),
    Array("funcionalidad", "id_funcionalidad", 2, 4, "ADD", {id_funcionalidad: "12345678901"}, true),
    Array("funcionalidad", "id_funcionalidad", 3, 5, "ADD", {id_funcionalidad: "14a"}, 'id_funcionalidad_format_ko'),
    Array("funcionalidad", "id_funcionalidad", 3, 6, "ADD", {id_funcionalidad: "14"}, true),
    Array("funcionalidad", "id_funcionalidad", 4, 7, "ADD", {id_funcionalidad: "14"}, true),

    Array("funcionalidad", "nombre_funcionalidad", 5, 8, "ADD", {nombre_funcionalidad: "Gest"}, 'nombre_funcionalidad_min_size_ko'),
    Array("funcionalidad", "nombre_funcionalidad", 5, 9, "ADD", {nombre_funcionalidad: "Gesti"}, true),
    Array("funcionalidad", "nombre_funcionalidad", 6, 10, "ADD", {nombre_funcionalidad: "GestionarUsuariosRolesPermisosAccionesPersonasGes"}, 'nombre_funcionalidad_max_size_ko'),
    Array("funcionalidad", "nombre_funcionalidad", 6, 11, "ADD", {nombre_funcionalidad: "GestionarUsuariosRolesPermisosAccionesPersonasGe"}, true),
    Array("funcionalidad", "nombre_funcionalidad", 7, 12, "ADD", {nombre_funcionalidad: "Gestionar2"}, 'nombre_funcionalidad_format_ko'),
    Array("funcionalidad", "nombre_funcionalidad", 7, 13, "ADD", {nombre_funcionalidad: "Gestionar"}, true),
    Array("funcionalidad", "nombre_funcionalidad", 8, 14, "ADD", {nombre_funcionalidad: "Gestionar"}, true),

    Array("funcionalidad", "descrip_funcionalidad", 9, 15, "ADD", {descrip_funcionalidad: "Gest"}, 'descrip_funcionalidad_min_size_ko'),
    Array("funcionalidad", "descrip_funcionalidad", 9, 16, "ADD", {descrip_funcionalidad: "Gesti"}, true),
    Array("funcionalidad", "descrip_funcionalidad", 10, 17, "ADD", {descrip_funcionalidad: "Gestiona los usuarios del sistema: permite darlos de alta, modificar datos, borrarlos y buscarlos por cualquiera de sus campos; solo pueden acceder a ella los usuarios con permisos de administrador...."}, 'descrip_funcionalidad_max_size_ko'),
    Array("funcionalidad", "descrip_funcionalidad", 10, 18, "ADD", {descrip_funcionalidad: "Gestiona los usuarios del sistema: permite darlos de alta, modificar datos, borrarlos y buscarlos por cualquiera de sus campos; solo pueden acceder a ella los usuarios con permisos de administrador..."}, true),
    Array("funcionalidad", "descrip_funcionalidad", 11, 19, "ADD", {descrip_funcionalidad: "Gestiona 2 usuarios del sistema."}, 'descrip_funcionalidad_format_ko'),
    Array("funcionalidad", "descrip_funcionalidad", 11, 20, "ADD", {descrip_funcionalidad: "Gestiona los usuarios del sistema."}, true),
    Array("funcionalidad", "descrip_funcionalidad", 12, 21, "ADD", {descrip_funcionalidad: "Gestiona los usuarios del sistema."}, true),


    //EDIT
    Array("funcionalidad", "id_funcionalidad", 13, 22, "EDIT", {id_funcionalidad: ""}, 'id_funcionalidad_min_size_ko'),
    Array("funcionalidad", "id_funcionalidad", 13, 23, "EDIT", {id_funcionalidad: "1"}, true),
    Array("funcionalidad", "id_funcionalidad", 14, 24, "EDIT", {id_funcionalidad: "123456789012"}, 'id_funcionalidad_max_size_ko'),
    Array("funcionalidad", "id_funcionalidad", 14, 25, "EDIT", {id_funcionalidad: "12345678901"}, true),
    Array("funcionalidad", "id_funcionalidad", 15, 26, "EDIT", {id_funcionalidad: "14a"}, 'id_funcionalidad_format_ko'),
    Array("funcionalidad", "id_funcionalidad", 15, 27, "EDIT", {id_funcionalidad: "14"}, true),
    Array("funcionalidad", "id_funcionalidad", 16, 28, "EDIT", {id_funcionalidad: "14"}, true),

    Array("funcionalidad", "nombre_funcionalidad", 17, 29, "EDIT", {nombre_funcionalidad: "Gest"}, 'nombre_funcionalidad_min_size_ko'),
    Array("funcionalidad", "nombre_funcionalidad", 17, 30, "EDIT", {nombre_funcionalidad: "Gesti"}, true),
    Array("funcionalidad", "nombre_funcionalidad", 18, 31, "EDIT", {nombre_funcionalidad: "GestionarUsuariosRolesPermisosAccionesPersonasGes"}, 'nombre_funcionalidad_max_size_ko'),
    Array("funcionalidad", "nombre_funcionalidad", 18, 32, "EDIT", {nombre_funcionalidad: "GestionarUsuariosRolesPermisosAccionesPersonasGe"}, true),
    Array("funcionalidad", "nombre_funcionalidad", 19, 33, "EDIT", {nombre_funcionalidad: "Gestionar2"}, 'nombre_funcionalidad_format_ko'),
    Array("funcionalidad", "nombre_funcionalidad", 19, 34, "EDIT", {nombre_funcionalidad: "Gestionar"}, true),
    Array("funcionalidad", "nombre_funcionalidad", 20, 35, "EDIT", {nombre_funcionalidad: "Gestionar"}, true),

    Array("funcionalidad", "descrip_funcionalidad", 21, 36, "EDIT", {descrip_funcionalidad: "Gest"}, 'descrip_funcionalidad_min_size_ko'),
    Array("funcionalidad", "descrip_funcionalidad", 21, 37, "EDIT", {descrip_funcionalidad: "Gesti"}, true),
    Array("funcionalidad", "descrip_funcionalidad", 22, 38, "EDIT", {descrip_funcionalidad: "Gestiona los usuarios del sistema: permite darlos de alta, modificar datos, borrarlos y buscarlos por cualquiera de sus campos; solo pueden acceder a ella los usuarios con permisos de administrador...."}, 'descrip_funcionalidad_max_size_ko'),
    Array("funcionalidad", "descrip_funcionalidad", 22, 39, "EDIT", {descrip_funcionalidad: "Gestiona los usuarios del sistema: permite darlos de alta, modificar datos, borrarlos y buscarlos por cualquiera de sus campos; solo pueden acceder a ella los usuarios con permisos de administrador..."}, true),
    Array("funcionalidad", "descrip_funcionalidad", 23, 40, "EDIT", {descrip_funcionalidad: "Gestiona 2 usuarios del sistema."}, 'descrip_funcionalidad_format_ko'),
    Array("funcionalidad", "descrip_funcionalidad", 23, 41, "EDIT", {descrip_funcionalidad: "Gestiona los usuarios del sistema."}, true),
    Array("funcionalidad", "descrip_funcionalidad", 24, 42, "EDIT", {descrip_funcionalidad: "Gestiona los usuarios del sistema."}, true),


    //SEARCH
    Array("funcionalidad", "id_funcionalidad", 25, 43, "SEARCH", {id_funcionalidad: "123456789012"}, 'id_funcionalidad_max_size_ko'),
    Array("funcionalidad", "id_funcionalidad", 25, 44, "SEARCH", {id_funcionalidad: "12345678901"}, true),
    Array("funcionalidad", "id_funcionalidad", 26, 45, "SEARCH", {id_funcionalidad: "14a"}, 'id_funcionalidad_format_ko'),
    Array("funcionalidad", "id_funcionalidad", 26, 46, "SEARCH", {id_funcionalidad: "14"}, true),
    Array("funcionalidad", "id_funcionalidad", 27, 47, "SEARCH", {id_funcionalidad: "14"}, true),

    Array("funcionalidad", "nombre_funcionalidad", 28, 48, "SEARCH", {nombre_funcionalidad: "GestionarUsuariosRolesPermisosAccionesPersonasGes"}, 'nombre_funcionalidad_max_size_ko'),
    Array("funcionalidad", "nombre_funcionalidad", 28, 49, "SEARCH", {nombre_funcionalidad: "GestionarUsuariosRolesPermisosAccionesPersonasGe"}, true),
    Array("funcionalidad", "nombre_funcionalidad", 29, 50, "SEARCH", {nombre_funcionalidad: "Gestionar2"}, 'nombre_funcionalidad_format_ko'),
    Array("funcionalidad", "nombre_funcionalidad", 29, 51, "SEARCH", {nombre_funcionalidad: "Gestionar"}, true),
    Array("funcionalidad", "nombre_funcionalidad", 30, 52, "SEARCH", {nombre_funcionalidad: "Gestionar"}, true),

    Array("funcionalidad", "descrip_funcionalidad", 31, 53, "SEARCH", {descrip_funcionalidad: "Gestiona los usuarios del sistema: permite darlos de alta, modificar datos, borrarlos y buscarlos por cualquiera de sus campos; solo pueden acceder a ella los usuarios con permisos de administrador...."}, 'descrip_funcionalidad_max_size_ko'),
    Array("funcionalidad", "descrip_funcionalidad", 31, 54, "SEARCH", {descrip_funcionalidad: "Gestiona los usuarios del sistema: permite darlos de alta, modificar datos, borrarlos y buscarlos por cualquiera de sus campos; solo pueden acceder a ella los usuarios con permisos de administrador..."}, true),
    Array("funcionalidad", "descrip_funcionalidad", 32, 55, "SEARCH", {descrip_funcionalidad: "Gestiona 2 usuarios del sistema."}, 'descrip_funcionalidad_format_ko'),
    Array("funcionalidad", "descrip_funcionalidad", 32, 56, "SEARCH", {descrip_funcionalidad: "Gestiona los usuarios del sistema."}, true),
    Array("funcionalidad", "descrip_funcionalidad", 33, 57, "SEARCH", {descrip_funcionalidad: "Gestiona los usuarios del sistema."}, true)
);