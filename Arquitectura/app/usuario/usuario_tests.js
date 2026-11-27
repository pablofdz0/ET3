/**
 * Definición de tests y pruebas de validación de la entidad usuario.
 *
 * @file usuario_tests.js
 */

/**
 * Definición de los tests de usuario. Cada elemento es
 * [entidad, campo, tag, nº test, descripción, tipo de comprobación, acción, resultado esperado, mensaje].
 *
 * @type {Array<Array<(string|number|boolean)>>}
 */
var usuario_def_tests = Array(

    //ADD
    Array("usuario", "dni", "input", 1, "Cumple tamaño mínimo 9", 'min_size', "ADD", 'dni_min_size_ko', "El DNI es demasiado corto, debe tener al menos longitud 9."),
    Array("usuario", "dni", "input", 2, "Cumple tamaño máximo 9", 'max_size', "ADD", 'dni_max_size_ko', "El DNI supera el tamaño permitido, debe tener como mucho longitud 9."),
    Array("usuario", "dni", "input", 3, "Cumple formato: 8 números seguidos de una letra mayúscula", 'format', "ADD", 'dni_format_ko', "El DNI no cumple el formato correcto, debe contener 8 números seguidos de una letra mayúscula."),
    Array("usuario", "dni", "input", 4, "Cumple letra del DNI correcta", 'personalized', "ADD", 'dni_personalized_ko', "El DNI no es válido, la letra no corresponde con el número."),
    Array("usuario", "dni", "input", 5, "Cumple todas las validaciones", 'valid', "ADD", true, "El DNI es correcto."),

    Array("usuario", "usuario", "input", 6, "Cumple tamaño mínimo 5", 'min_size', "ADD", 'usuario_min_size_ko', "El usuario es demasiado corto, debe tener al menos longitud 5."),
    Array("usuario", "usuario", "input", 7, "Cumple tamaño máximo 45", 'max_size', "ADD", 'usuario_max_size_ko', "El usuario supera el tamaño permitido, debe tener como mucho longitud 45."),
    Array("usuario", "usuario", "input", 8, "Cumple formato: solo letras sin ñ ni acentos", 'format', "ADD", 'usuario_format_ko', "El usuario no cumple el formato correcto, debe contener solo letras sin ñ ni acentos."),
    Array("usuario", "usuario", "input", 9, "Cumple todas las validaciones", 'valid', "ADD", true, "El usuario es correcto."),

    Array("usuario", "contrasena", "input", 10, "Cumple tamaño mínimo 8", 'min_size', "ADD", 'contrasena_min_size_ko', "La contraseña es demasiado corta, debe tener al menos longitud 8."),
    Array("usuario", "contrasena", "input", 11, "Cumple tamaño máximo 45", 'max_size', "ADD", 'contrasena_max_size_ko', "La contraseña supera el tamaño permitido, debe tener como mucho longitud 45."),
    Array("usuario", "contrasena", "input", 12, "Cumple formato: solo letras sin ñ ni acentos", 'format', "ADD", 'contrasena_format_ko', "La contraseña no cumple el formato correcto, debe contener solo letras sin ñ ni acentos."),
    Array("usuario", "contrasena", "input", 13, "Cumple todas las validaciones", 'valid', "ADD", true, "La contraseña es correcta."),

    Array("usuario", "id_rol", "select", 14, "Cumple tamaño mínimo 1", 'min_size', "ADD", 'id_rol_min_size_ko', "El id del rol es demasiado corto, debe tener al menos longitud 1."),
    Array("usuario", "id_rol", "select", 15, "Cumple tamaño máximo 11", 'max_size', "ADD", 'id_rol_max_size_ko', "El id del rol supera el tamaño permitido, debe tener como mucho longitud 11."),
    Array("usuario", "id_rol", "select", 16, "Cumple formato: solo números", 'format', "ADD", 'id_rol_format_ko', "El id del rol no cumple el formato correcto, debe contener solo números."),
    Array("usuario", "id_rol", "select", 17, "Cumple todas las validaciones", 'valid', "ADD", true, "El id del rol es correcto."),


    //EDIT
    Array("usuario", "dni", "input", 18, "Cumple tamaño mínimo 9", 'min_size', "EDIT", 'dni_min_size_ko', "El DNI es demasiado corto, debe tener al menos longitud 9."),
    Array("usuario", "dni", "input", 19, "Cumple tamaño máximo 9", 'max_size', "EDIT", 'dni_max_size_ko', "El DNI supera el tamaño permitido, debe tener como mucho longitud 9."),
    Array("usuario", "dni", "input", 20, "Cumple formato: 8 números seguidos de una letra mayúscula", 'format', "EDIT", 'dni_format_ko', "El DNI no cumple el formato correcto, debe contener 8 números seguidos de una letra mayúscula."),
    Array("usuario", "dni", "input", 21, "Cumple letra del DNI correcta", 'personalized', "EDIT", 'dni_personalized_ko', "El DNI no es válido, la letra no corresponde con el número."),
    Array("usuario", "dni", "input", 22, "Cumple todas las validaciones", 'valid', "EDIT", true, "El DNI es correcto."),

    Array("usuario", "usuario", "input", 23, "Cumple tamaño mínimo 5", 'min_size', "EDIT", 'usuario_min_size_ko', "El usuario es demasiado corto, debe tener al menos longitud 5."),
    Array("usuario", "usuario", "input", 24, "Cumple tamaño máximo 45", 'max_size', "EDIT", 'usuario_max_size_ko', "El usuario supera el tamaño permitido, debe tener como mucho longitud 45."),
    Array("usuario", "usuario", "input", 25, "Cumple formato: solo letras sin ñ ni acentos", 'format', "EDIT", 'usuario_format_ko', "El usuario no cumple el formato correcto, debe contener solo letras sin ñ ni acentos."),
    Array("usuario", "usuario", "input", 26, "Cumple todas las validaciones", 'valid', "EDIT", true, "El usuario es correcto."),

    Array("usuario", "contrasena", "input", 27, "Cumple tamaño mínimo 8", 'min_size', "EDIT", 'contrasena_min_size_ko', "La contraseña es demasiado corta, debe tener al menos longitud 8."),
    Array("usuario", "contrasena", "input", 28, "Cumple tamaño máximo 45", 'max_size', "EDIT", 'contrasena_max_size_ko', "La contraseña supera el tamaño permitido, debe tener como mucho longitud 45."),
    Array("usuario", "contrasena", "input", 29, "Cumple formato: solo letras sin ñ ni acentos", 'format', "EDIT", 'contrasena_format_ko', "La contraseña no cumple el formato correcto, debe contener solo letras sin ñ ni acentos."),
    Array("usuario", "contrasena", "input", 30, "Cumple todas las validaciones", 'valid', "EDIT", true, "La contraseña es correcta."),

    Array("usuario", "id_rol", "select", 31, "Cumple tamaño mínimo 1", 'min_size', "EDIT", 'id_rol_min_size_ko', "El id del rol es demasiado corto, debe tener al menos longitud 1."),
    Array("usuario", "id_rol", "select", 32, "Cumple tamaño máximo 11", 'max_size', "EDIT", 'id_rol_max_size_ko', "El id del rol supera el tamaño permitido, debe tener como mucho longitud 11."),
    Array("usuario", "id_rol", "select", 33, "Cumple formato: solo números", 'format', "EDIT", 'id_rol_format_ko', "El id del rol no cumple el formato correcto, debe contener solo números."),
    Array("usuario", "id_rol", "select", 34, "Cumple todas las validaciones", 'valid', "EDIT", true, "El id del rol es correcto."),


    //SEARCH
    Array("usuario", "dni", "input", 35, "Cumple tamaño máximo 9", 'max_size', "SEARCH", 'dni_max_size_ko', "El DNI supera el tamaño permitido, debe tener como mucho longitud 9."),
    Array("usuario", "dni", "input", 36, "Cumple formato: solo números y letras mayúsculas", 'format', "SEARCH", 'dni_format_ko', "El DNI no cumple el formato correcto, debe contener solo números y letras mayúsculas."),
    Array("usuario", "dni", "input", 37, "Cumple todas las validaciones", 'valid', "SEARCH", true, "El DNI es correcto."),

    Array("usuario", "usuario", "input", 38, "Cumple tamaño máximo 45", 'max_size', "SEARCH", 'usuario_max_size_ko', "El usuario supera el tamaño permitido, debe tener como mucho longitud 45."),
    Array("usuario", "usuario", "input", 39, "Cumple formato: solo letras sin ñ ni acentos", 'format', "SEARCH", 'usuario_format_ko', "El usuario no cumple el formato correcto, debe contener solo letras sin ñ ni acentos."),
    Array("usuario", "usuario", "input", 40, "Cumple todas las validaciones", 'valid', "SEARCH", true, "El usuario es correcto."),

    Array("usuario", "id_rol", "select", 41, "Cumple tamaño máximo 11", 'max_size', "SEARCH", 'id_rol_max_size_ko', "El id del rol supera el tamaño permitido, debe tener como mucho longitud 11."),
    Array("usuario", "id_rol", "select", 42, "Cumple formato: solo números", 'format', "SEARCH", 'id_rol_format_ko', "El id del rol no cumple el formato correcto, debe contener solo números."),
    Array("usuario", "id_rol", "select", 43, "Cumple todas las validaciones", 'valid', "SEARCH", true, "El id del rol es correcto.")
);

/**
 * Pruebas de usuario. Cada elemento es
 * [entidad, campo, nº test, nº prueba, acción, valores de prueba, resultado esperado].
 *
 * @type {Array<Array<(string|number|Object|boolean)>>}
 */
var usuario_pruebas = Array(

    //ADD
    Array("usuario", "dni", 1, 1, "ADD", {dni: "3456789V"}, 'dni_min_size_ko'),
    Array("usuario", "dni", 1, 2, "ADD", {dni: "34567890V"}, true),
    Array("usuario", "dni", 2, 3, "ADD", {dni: "345678901V"}, 'dni_max_size_ko'),
    Array("usuario", "dni", 2, 4, "ADD", {dni: "34567890V"}, true),
    Array("usuario", "dni", 3, 5, "ADD", {dni: "3456789-V"}, 'dni_format_ko'),
    Array("usuario", "dni", 3, 6, "ADD", {dni: "34567890V"}, true),
    Array("usuario", "dni", 4, 7, "ADD", {dni: "34567890A"}, 'dni_personalized_ko'),
    Array("usuario", "dni", 4, 8, "ADD", {dni: "34567890V"}, true),
    Array("usuario", "dni", 5, 9, "ADD", {dni: "34567890V"}, true),

    Array("usuario", "usuario", 6, 10, "ADD", {usuario: "pabl"}, 'usuario_min_size_ko'),
    Array("usuario", "usuario", 6, 11, "ADD", {usuario: "pablo"}, true),
    Array("usuario", "usuario", 7, 12, "ADD", {usuario: "pablofernandezcaminopablofernandezcaminopablos"}, 'usuario_max_size_ko'),
    Array("usuario", "usuario", 7, 13, "ADD", {usuario: "pablofernandezcaminopablofernandezcaminopablo"}, true),
    Array("usuario", "usuario", 8, 14, "ADD", {usuario: "pablofernández"}, 'usuario_format_ko'),
    Array("usuario", "usuario", 8, 15, "ADD", {usuario: "pablofernandez"}, true),
    Array("usuario", "usuario", 9, 16, "ADD", {usuario: "pablof"}, true),

    Array("usuario", "contrasena", 10, 17, "ADD", {contrasena: "secreto"}, 'contrasena_min_size_ko'),
    Array("usuario", "contrasena", 10, 18, "ADD", {contrasena: "secretop"}, true),
    Array("usuario", "contrasena", 11, 19, "ADD", {contrasena: "secretopabloclavesecretopabloclavesecretopabls"}, 'contrasena_max_size_ko'),
    Array("usuario", "contrasena", 11, 20, "ADD", {contrasena: "secretopabloclavesecretopabloclavesecretopabl"}, true),
    Array("usuario", "contrasena", 12, 21, "ADD", {contrasena: "secretopablo1"}, 'contrasena_format_ko'),
    Array("usuario", "contrasena", 12, 22, "ADD", {contrasena: "secretopablo"}, true),
    Array("usuario", "contrasena", 13, 23, "ADD", {contrasena: "secretopablo"}, true),

    Array("usuario", "id_rol", 14, 24, "ADD", {id_rol: ""}, 'id_rol_min_size_ko'),
    Array("usuario", "id_rol", 14, 25, "ADD", {id_rol: "3"}, true),
    Array("usuario", "id_rol", 15, 26, "ADD", {id_rol: "123456789012"}, 'id_rol_max_size_ko'),
    Array("usuario", "id_rol", 15, 27, "ADD", {id_rol: "12345678901"}, true),
    Array("usuario", "id_rol", 16, 28, "ADD", {id_rol: "3a"}, 'id_rol_format_ko'),
    Array("usuario", "id_rol", 16, 29, "ADD", {id_rol: "3"}, true),
    Array("usuario", "id_rol", 17, 30, "ADD", {id_rol: "3"}, true),


    //EDIT
    Array("usuario", "dni", 18, 31, "EDIT", {dni: "3456789V"}, 'dni_min_size_ko'),
    Array("usuario", "dni", 18, 32, "EDIT", {dni: "34567890V"}, true),
    Array("usuario", "dni", 19, 33, "EDIT", {dni: "345678901V"}, 'dni_max_size_ko'),
    Array("usuario", "dni", 19, 34, "EDIT", {dni: "34567890V"}, true),
    Array("usuario", "dni", 20, 35, "EDIT", {dni: "3456789-V"}, 'dni_format_ko'),
    Array("usuario", "dni", 20, 36, "EDIT", {dni: "34567890V"}, true),
    Array("usuario", "dni", 21, 37, "EDIT", {dni: "34567890A"}, 'dni_personalized_ko'),
    Array("usuario", "dni", 21, 38, "EDIT", {dni: "34567890V"}, true),
    Array("usuario", "dni", 22, 39, "EDIT", {dni: "34567890V"}, true),

    Array("usuario", "usuario", 23, 40, "EDIT", {usuario: "pabl"}, 'usuario_min_size_ko'),
    Array("usuario", "usuario", 23, 41, "EDIT", {usuario: "pablo"}, true),
    Array("usuario", "usuario", 24, 42, "EDIT", {usuario: "pablofernandezcaminopablofernandezcaminopablos"}, 'usuario_max_size_ko'),
    Array("usuario", "usuario", 24, 43, "EDIT", {usuario: "pablofernandezcaminopablofernandezcaminopablo"}, true),
    Array("usuario", "usuario", 25, 44, "EDIT", {usuario: "pablofernández"}, 'usuario_format_ko'),
    Array("usuario", "usuario", 25, 45, "EDIT", {usuario: "pablofernandez"}, true),
    Array("usuario", "usuario", 26, 46, "EDIT", {usuario: "pablof"}, true),

    Array("usuario", "contrasena", 27, 47, "EDIT", {contrasena: "secreto"}, 'contrasena_min_size_ko'),
    Array("usuario", "contrasena", 27, 48, "EDIT", {contrasena: "secretop"}, true),
    Array("usuario", "contrasena", 28, 49, "EDIT", {contrasena: "secretopabloclavesecretopabloclavesecretopabls"}, 'contrasena_max_size_ko'),
    Array("usuario", "contrasena", 28, 50, "EDIT", {contrasena: "secretopabloclavesecretopabloclavesecretopabl"}, true),
    Array("usuario", "contrasena", 29, 51, "EDIT", {contrasena: "secretopablo1"}, 'contrasena_format_ko'),
    Array("usuario", "contrasena", 29, 52, "EDIT", {contrasena: "secretopablo"}, true),
    Array("usuario", "contrasena", 30, 53, "EDIT", {contrasena: "secretopablo"}, true),

    Array("usuario", "id_rol", 31, 54, "EDIT", {id_rol: ""}, 'id_rol_min_size_ko'),
    Array("usuario", "id_rol", 31, 55, "EDIT", {id_rol: "3"}, true),
    Array("usuario", "id_rol", 32, 56, "EDIT", {id_rol: "123456789012"}, 'id_rol_max_size_ko'),
    Array("usuario", "id_rol", 32, 57, "EDIT", {id_rol: "12345678901"}, true),
    Array("usuario", "id_rol", 33, 58, "EDIT", {id_rol: "3a"}, 'id_rol_format_ko'),
    Array("usuario", "id_rol", 33, 59, "EDIT", {id_rol: "3"}, true),
    Array("usuario", "id_rol", 34, 60, "EDIT", {id_rol: "3"}, true),


    //SEARCH
    Array("usuario", "dni", 35, 61, "SEARCH", {dni: "345678901V"}, 'dni_max_size_ko'),
    Array("usuario", "dni", 35, 62, "SEARCH", {dni: "34567890V"}, true),
    Array("usuario", "dni", 36, 63, "SEARCH", {dni: "3456-890V"}, 'dni_format_ko'),
    Array("usuario", "dni", 36, 64, "SEARCH", {dni: "3456"}, true),
    Array("usuario", "dni", 37, 65, "SEARCH", {dni: "34567890V"}, true),

    Array("usuario", "usuario", 38, 66, "SEARCH", {usuario: "pablofernandezcaminopablofernandezcaminopablos"}, 'usuario_max_size_ko'),
    Array("usuario", "usuario", 38, 67, "SEARCH", {usuario: "pablofernandezcaminopablofernandezcaminopablo"}, true),
    Array("usuario", "usuario", 39, 68, "SEARCH", {usuario: "pablofernández"}, 'usuario_format_ko'),
    Array("usuario", "usuario", 39, 69, "SEARCH", {usuario: "pablofernandez"}, true),
    Array("usuario", "usuario", 40, 70, "SEARCH", {usuario: "pablof"}, true),

    Array("usuario", "id_rol", 41, 71, "SEARCH", {id_rol: "123456789012"}, 'id_rol_max_size_ko'),
    Array("usuario", "id_rol", 41, 72, "SEARCH", {id_rol: "12345678901"}, true),
    Array("usuario", "id_rol", 42, 73, "SEARCH", {id_rol: "3a"}, 'id_rol_format_ko'),
    Array("usuario", "id_rol", 42, 74, "SEARCH", {id_rol: "3"}, true),
    Array("usuario", "id_rol", 43, 75, "SEARCH", {id_rol: "3"}, true)
);