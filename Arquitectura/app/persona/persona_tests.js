/**
 * Definición de tests y pruebas de validación de la entidad persona.
 *
 * @file persona_tests.js
 */

/**
 * Definición de los tests de persona. Cada elemento es
 * [entidad, campo, tag, nº test, descripción, tipo de comprobación, acción, resultado esperado, mensaje].
 *
 * @type {Array<Array<(string|number|boolean)>>}
 */
var persona_def_tests = Array(

    //ADD
    Array("persona", "dni", "input", 1, "Cumple tamaño mínimo 9", 'min_size', "ADD", 'dni_min_size_ko', "El DNI es demasiado corto, debe tener al menos longitud 9."),
    Array("persona", "dni", "input", 2, "Cumple tamaño máximo 9", 'max_size', "ADD", 'dni_max_size_ko', "El DNI supera el tamaño permitido, debe tener como mucho longitud 9."),
    Array("persona", "dni", "input", 3, "Cumple formato: 8 números seguidos de una letra mayúscula", 'format', "ADD", 'dni_format_ko', "El DNI no cumple el formato correcto, debe contener 8 números seguidos de una letra mayúscula."),
    Array("persona", "dni", "input", 4, "Cumple letra del DNI correcta", 'personalized', "ADD", 'dni_personalized_ko', "El DNI no es válido, la letra no corresponde con el número."),
    Array("persona", "dni", "input", 5, "Cumple todas las validaciones", 'valid', "ADD", true, "El DNI es correcto."),

    Array("persona", "nombre_persona", "input", 6, "Cumple tamaño mínimo 2", 'min_size', "ADD", 'nombre_persona_min_size_ko', "El nombre es demasiado corto, debe tener al menos longitud 2."),
    Array("persona", "nombre_persona", "input", 7, "Cumple tamaño máximo 45", 'max_size', "ADD", 'nombre_persona_max_size_ko', "El nombre supera el tamaño permitido, debe tener como mucho longitud 45."),
    Array("persona", "nombre_persona", "input", 8, "Cumple formato: solo letras (con ñ y acentos), puntos, guiones y espacios", 'format', "ADD", 'nombre_persona_format_ko', "El nombre no cumple el formato correcto, debe contener solo letras (con ñ y acentos), puntos, guiones y espacios."),
    Array("persona", "nombre_persona", "input", 9, "Cumple todas las validaciones", 'valid', "ADD", true, "El nombre es correcto."),

    Array("persona", "apellidos_persona", "input", 10, "Cumple tamaño mínimo 3", 'min_size', "ADD", 'apellidos_persona_min_size_ko', "Los apellidos son demasiado cortos, debe tener al menos longitud 3."),
    Array("persona", "apellidos_persona", "input", 11, "Cumple tamaño máximo 100", 'max_size', "ADD", 'apellidos_persona_max_size_ko', "Los apellidos superan el tamaño permitido, debe tener como mucho longitud 100."),
    Array("persona", "apellidos_persona", "input", 12, "Cumple formato: solo letras (con ñ y acentos), puntos, guiones y espacios", 'format', "ADD", 'apellidos_persona_format_ko', "Los apellidos no cumplen el formato correcto, debe contener solo letras (con ñ y acentos), puntos, guiones y espacios."),
    Array("persona", "apellidos_persona", "input", 13, "Cumple todas las validaciones", 'valid', "ADD", true, "Los apellidos son correctos."),

    Array("persona", "fechaNacimiento_persona", "input", 14, "Cumple formato: el formato dd/mm/aaaa", 'format', "ADD", 'fechaNacimiento_persona_format_ko', "La fecha de nacimiento no cumple el formato correcto, debe contener el formato dd/mm/aaaa."),
    Array("persona", "fechaNacimiento_persona", "input", 15, "Cumple ser una fecha existente y no posterior a hoy", 'personalized', "ADD", 'fechaNacimiento_persona_personalized_ko', "La fecha de nacimiento no es válida, debe ser una fecha existente y no posterior a hoy."),
    Array("persona", "fechaNacimiento_persona", "input", 16, "Cumple todas las validaciones", 'valid', "ADD", true, "La fecha de nacimiento es correcta."),

    Array("persona", "direccion_persona", "textarea", 17, "Cumple tamaño mínimo 10", 'min_size', "ADD", 'direccion_persona_min_size_ko', "La dirección es demasiado corta, debe tener al menos longitud 10."),
    Array("persona", "direccion_persona", "textarea", 18, "Cumple tamaño máximo 200", 'max_size', "ADD", 'direccion_persona_max_size_ko', "La dirección supera el tamaño permitido, debe tener como mucho longitud 200."),
    Array("persona", "direccion_persona", "textarea", 19, "Cumple formato: solo letras (con ñ y acentos), números, puntos, guiones, punto y coma, espacios y /", 'format', "ADD", 'direccion_persona_format_ko', "La dirección no cumple el formato correcto, debe contener solo letras (con ñ y acentos), números, puntos, guiones, punto y coma, espacios y /."),
    Array("persona", "direccion_persona", "textarea", 20, "Cumple todas las validaciones", 'valid', "ADD", true, "La dirección es correcta."),

    Array("persona", "telefono_persona", "input", 21, "Cumple tamaño mínimo 9", 'min_size', "ADD", 'telefono_persona_min_size_ko', "El teléfono es demasiado corto, debe tener al menos longitud 9."),
    Array("persona", "telefono_persona", "input", 22, "Cumple tamaño máximo 9", 'max_size', "ADD", 'telefono_persona_max_size_ko', "El teléfono supera el tamaño permitido, debe tener como mucho longitud 9."),
    Array("persona", "telefono_persona", "input", 23, "Cumple formato: solo números", 'format', "ADD", 'telefono_persona_format_ko', "El teléfono no cumple el formato correcto, debe contener solo números."),
    Array("persona", "telefono_persona", "input", 24, "Cumple ser un teléfono español válido", 'personalized', "ADD", 'telefono_persona_personalized_ko', "El teléfono no es válido, debe empezar por 6, 7, 8 o 9."),
    Array("persona", "telefono_persona", "input", 25, "Cumple todas las validaciones", 'valid', "ADD", true, "El teléfono es correcto."),

    Array("persona", "email_persona", "input", 26, "Cumple tamaño mínimo 6", 'min_size', "ADD", 'email_persona_min_size_ko', "El email es demasiado corto, debe tener al menos longitud 6."),
    Array("persona", "email_persona", "input", 27, "Cumple tamaño máximo 45", 'max_size', "ADD", 'email_persona_max_size_ko', "El email supera el tamaño permitido, debe tener como mucho longitud 45."),
    Array("persona", "email_persona", "input", 28, "Cumple formato: un formato de email válido (usuario@dominio.ext)", 'format', "ADD", 'email_persona_format_ko', "El email no cumple el formato correcto, debe contener un formato de email válido (usuario@dominio.ext)."),
    Array("persona", "email_persona", "input", 29, "Cumple todas las validaciones", 'valid', "ADD", true, "El email es correcto."),

    Array("persona", "foto_persona", "input", 30, "Cumple tamaño mínimo 3", 'min_size', "ADD", 'foto_persona_min_size_ko', "El nombre de la foto es demasiado corto, debe tener al menos longitud 3."),
    Array("persona", "foto_persona", "input", 31, "Cumple tamaño máximo 15", 'max_size', "ADD", 'foto_persona_max_size_ko', "El nombre de la foto supera el tamaño permitido, debe tener como mucho longitud 15."),
    Array("persona", "foto_persona", "input", 32, "Cumple formato: solo letras y puntos", 'format', "ADD", 'foto_persona_format_ko', "El nombre de la foto no cumple el formato correcto, debe contener solo letras y puntos."),
    Array("persona", "foto_persona", "input", 33, "Cumple todas las validaciones", 'valid', "ADD", true, "El nombre de la foto es correcto."),

    Array("persona", "nuevo_foto_persona", "file", 34, "Cumple que se ha seleccionado un fichero", 'exist_file', "ADD", 'nuevo_foto_persona_exist_file_ko', "Debe seleccionar una foto."),
    Array("persona", "nuevo_foto_persona", "file", 35, "Cumple tipo de fichero jpg o jpeg", 'type_file', "ADD", 'nuevo_foto_persona_type_file_ko', "La foto debe ser un fichero jpg o jpeg."),
    Array("persona", "nuevo_foto_persona", "file", 36, "Cumple nombre del fichero: solo letras y puntos, entre 3 y 15 caracteres", 'format_name_file', "ADD", 'nuevo_foto_persona_format_name_file_ko', "El nombre de la foto no es correcto, debe contener solo letras y puntos y tener entre 3 y 15 caracteres."),
    Array("persona", "nuevo_foto_persona", "file", 37, "Cumple tamaño de fichero máximo 2 MB", 'max_size_file', "ADD", 'nuevo_foto_persona_max_size_file_ko', "La foto supera el tamaño permitido, debe ocupar como mucho 2 MB."),
    Array("persona", "nuevo_foto_persona", "file", 38, "Cumple todas las validaciones", 'valid', "ADD", true, "La foto es correcta."),



    //EDIT
    Array("persona", "dni", "input", 39, "Cumple tamaño mínimo 9", 'min_size', "EDIT", 'dni_min_size_ko', "El DNI es demasiado corto, debe tener al menos longitud 9."),
    Array("persona", "dni", "input", 40, "Cumple tamaño máximo 9", 'max_size', "EDIT", 'dni_max_size_ko', "El DNI supera el tamaño permitido, debe tener como mucho longitud 9."),
    Array("persona", "dni", "input", 41, "Cumple formato: 8 números seguidos de una letra mayúscula", 'format', "EDIT", 'dni_format_ko', "El DNI no cumple el formato correcto, debe contener 8 números seguidos de una letra mayúscula."),
    Array("persona", "dni", "input", 42, "Cumple letra del DNI correcta", 'personalized', "EDIT", 'dni_personalized_ko', "El DNI no es válido, la letra no corresponde con el número."),
    Array("persona", "dni", "input", 43, "Cumple todas las validaciones", 'valid', "EDIT", true, "El DNI es correcto."),

    Array("persona", "nombre_persona", "input", 44, "Cumple tamaño mínimo 2", 'min_size', "EDIT", 'nombre_persona_min_size_ko', "El nombre es demasiado corto, debe tener al menos longitud 2."),
    Array("persona", "nombre_persona", "input", 45, "Cumple tamaño máximo 45", 'max_size', "EDIT", 'nombre_persona_max_size_ko', "El nombre supera el tamaño permitido, debe tener como mucho longitud 45."),
    Array("persona", "nombre_persona", "input", 46, "Cumple formato: solo letras (con ñ y acentos), puntos, guiones y espacios", 'format', "EDIT", 'nombre_persona_format_ko', "El nombre no cumple el formato correcto, debe contener solo letras (con ñ y acentos), puntos, guiones y espacios."),
    Array("persona", "nombre_persona", "input", 47, "Cumple todas las validaciones", 'valid', "EDIT", true, "El nombre es correcto."),

    Array("persona", "apellidos_persona", "input", 48, "Cumple tamaño mínimo 3", 'min_size', "EDIT", 'apellidos_persona_min_size_ko', "Los apellidos son demasiado cortos, debe tener al menos longitud 3."),
    Array("persona", "apellidos_persona", "input", 49, "Cumple tamaño máximo 100", 'max_size', "EDIT", 'apellidos_persona_max_size_ko', "Los apellidos superan el tamaño permitido, debe tener como mucho longitud 100."),
    Array("persona", "apellidos_persona", "input", 50, "Cumple formato: solo letras (con ñ y acentos), puntos, guiones y espacios", 'format', "EDIT", 'apellidos_persona_format_ko', "Los apellidos no cumplen el formato correcto, debe contener solo letras (con ñ y acentos), puntos, guiones y espacios."),
    Array("persona", "apellidos_persona", "input", 51, "Cumple todas las validaciones", 'valid', "EDIT", true, "Los apellidos son correctos."),

    Array("persona", "fechaNacimiento_persona", "input", 52, "Cumple formato: el formato dd/mm/aaaa", 'format', "EDIT", 'fechaNacimiento_persona_format_ko', "La fecha de nacimiento no cumple el formato correcto, debe contener el formato dd/mm/aaaa."),
    Array("persona", "fechaNacimiento_persona", "input", 53, "Cumple ser una fecha existente y no posterior a hoy", 'personalized', "EDIT", 'fechaNacimiento_persona_personalized_ko', "La fecha de nacimiento no es válida, debe ser una fecha existente y no posterior a hoy."),
    Array("persona", "fechaNacimiento_persona", "input", 54, "Cumple todas las validaciones", 'valid', "EDIT", true, "La fecha de nacimiento es correcta."),

    Array("persona", "direccion_persona", "textarea", 55, "Cumple tamaño mínimo 10", 'min_size', "EDIT", 'direccion_persona_min_size_ko', "La dirección es demasiado corta, debe tener al menos longitud 10."),
    Array("persona", "direccion_persona", "textarea", 56, "Cumple tamaño máximo 200", 'max_size', "EDIT", 'direccion_persona_max_size_ko', "La dirección supera el tamaño permitido, debe tener como mucho longitud 200."),
    Array("persona", "direccion_persona", "textarea", 57, "Cumple formato: solo letras (con ñ y acentos), números, puntos, guiones, punto y coma, espacios y /", 'format', "EDIT", 'direccion_persona_format_ko', "La dirección no cumple el formato correcto, debe contener solo letras (con ñ y acentos), números, puntos, guiones, punto y coma, espacios y /."),
    Array("persona", "direccion_persona", "textarea", 58, "Cumple todas las validaciones", 'valid', "EDIT", true, "La dirección es correcta."),

    Array("persona", "telefono_persona", "input", 59, "Cumple tamaño mínimo 9", 'min_size', "EDIT", 'telefono_persona_min_size_ko', "El teléfono es demasiado corto, debe tener al menos longitud 9."),
    Array("persona", "telefono_persona", "input", 60, "Cumple tamaño máximo 9", 'max_size', "EDIT", 'telefono_persona_max_size_ko', "El teléfono supera el tamaño permitido, debe tener como mucho longitud 9."),
    Array("persona", "telefono_persona", "input", 61, "Cumple formato: solo números", 'format', "EDIT", 'telefono_persona_format_ko', "El teléfono no cumple el formato correcto, debe contener solo números."),
    Array("persona", "telefono_persona", "input", 62, "Cumple ser un teléfono español válido", 'personalized', "EDIT", 'telefono_persona_personalized_ko', "El teléfono no es válido, debe empezar por 6, 7, 8 o 9."),
    Array("persona", "telefono_persona", "input", 63, "Cumple todas las validaciones", 'valid', "EDIT", true, "El teléfono es correcto."),

    Array("persona", "email_persona", "input", 64, "Cumple tamaño mínimo 6", 'min_size', "EDIT", 'email_persona_min_size_ko', "El email es demasiado corto, debe tener al menos longitud 6."),
    Array("persona", "email_persona", "input", 65, "Cumple tamaño máximo 45", 'max_size', "EDIT", 'email_persona_max_size_ko', "El email supera el tamaño permitido, debe tener como mucho longitud 45."),
    Array("persona", "email_persona", "input", 66, "Cumple formato: un formato de email válido (usuario@dominio.ext)", 'format', "EDIT", 'email_persona_format_ko', "El email no cumple el formato correcto, debe contener un formato de email válido (usuario@dominio.ext)."),
    Array("persona", "email_persona", "input", 67, "Cumple todas las validaciones", 'valid', "EDIT", true, "El email es correcto."),

    Array("persona", "foto_persona", "input", 68, "Cumple tamaño mínimo 3", 'min_size', "EDIT", 'foto_persona_min_size_ko', "El nombre de la foto es demasiado corto, debe tener al menos longitud 3."),
    Array("persona", "foto_persona", "input", 69, "Cumple tamaño máximo 15", 'max_size', "EDIT", 'foto_persona_max_size_ko', "El nombre de la foto supera el tamaño permitido, debe tener como mucho longitud 15."),
    Array("persona", "foto_persona", "input", 70, "Cumple formato: solo letras y puntos", 'format', "EDIT", 'foto_persona_format_ko', "El nombre de la foto no cumple el formato correcto, debe contener solo letras y puntos."),
    Array("persona", "foto_persona", "input", 71, "Cumple todas las validaciones", 'valid', "EDIT", true, "El nombre de la foto es correcto."),

    Array("persona", "nuevo_foto_persona", "file", 72, "Cumple que en EDIT no es obligatorio subir una foto nueva", 'exist_file', "EDIT", true, "No se modifica la foto."),
    Array("persona", "nuevo_foto_persona", "file", 73, "Cumple tipo de fichero jpg o jpeg", 'type_file', "EDIT", 'nuevo_foto_persona_type_file_ko', "La foto debe ser un fichero jpg o jpeg."),
    Array("persona", "nuevo_foto_persona", "file", 74, "Cumple nombre del fichero: solo letras y puntos, entre 3 y 15 caracteres", 'format_name_file', "EDIT", 'nuevo_foto_persona_format_name_file_ko', "El nombre de la foto no es correcto, debe contener solo letras y puntos y tener entre 3 y 15 caracteres."),
    Array("persona", "nuevo_foto_persona", "file", 75, "Cumple tamaño de fichero máximo 2 MB", 'max_size_file', "EDIT", 'nuevo_foto_persona_max_size_file_ko', "La foto supera el tamaño permitido, debe ocupar como mucho 2 MB."),
    Array("persona", "nuevo_foto_persona", "file", 76, "Cumple todas las validaciones", 'valid', "EDIT", true, "La foto es correcta."),



    //SEARCH
    Array("persona", "dni", "input", 77, "Cumple tamaño máximo 9", 'max_size', "SEARCH", 'dni_max_size_ko', "El DNI supera el tamaño permitido, debe tener como mucho longitud 9."),
    Array("persona", "dni", "input", 78, "Cumple formato: solo números y letras mayúsculas", 'format', "SEARCH", 'dni_format_ko', "El DNI no cumple el formato correcto, debe contener solo números y letras mayúsculas."),
    Array("persona", "dni", "input", 79, "Cumple todas las validaciones", 'valid', "SEARCH", true, "El DNI es correcto."),

    Array("persona", "nombre_persona", "input", 80, "Cumple tamaño máximo 45", 'max_size', "SEARCH", 'nombre_persona_max_size_ko', "El nombre supera el tamaño permitido, debe tener como mucho longitud 45."),
    Array("persona", "nombre_persona", "input", 81, "Cumple formato: solo letras (con ñ y acentos), puntos, guiones y espacios", 'format', "SEARCH", 'nombre_persona_format_ko', "El nombre no cumple el formato correcto, debe contener solo letras (con ñ y acentos), puntos, guiones y espacios."),
    Array("persona", "nombre_persona", "input", 82, "Cumple todas las validaciones", 'valid', "SEARCH", true, "El nombre es correcto."),

    Array("persona", "apellidos_persona", "input", 83, "Cumple tamaño máximo 100", 'max_size', "SEARCH", 'apellidos_persona_max_size_ko', "Los apellidos superan el tamaño permitido, debe tener como mucho longitud 100."),
    Array("persona", "apellidos_persona", "input", 84, "Cumple formato: solo letras (con ñ y acentos), puntos, guiones y espacios", 'format', "SEARCH", 'apellidos_persona_format_ko', "Los apellidos no cumplen el formato correcto, debe contener solo letras (con ñ y acentos), puntos, guiones y espacios."),
    Array("persona", "apellidos_persona", "input", 85, "Cumple todas las validaciones", 'valid', "SEARCH", true, "Los apellidos son correctos."),

    Array("persona", "fechaNacimiento_persona", "input", 86, "Cumple tamaño máximo 10", 'max_size', "SEARCH", 'fechaNacimiento_persona_max_size_ko', "La fecha de nacimiento supera el tamaño permitido, debe tener como mucho longitud 10."),
    Array("persona", "fechaNacimiento_persona", "input", 87, "Cumple que, si la fecha está completa, es una fecha existente", 'personalized', "SEARCH", 'fechaNacimiento_persona_personalized_ko', "La fecha de nacimiento no es válida, si se escribe completa debe ser una fecha existente."),
    Array("persona", "fechaNacimiento_persona", "input", 88, "Cumple formato: solo números y /", 'format', "SEARCH", 'fechaNacimiento_persona_format_ko', "La fecha de nacimiento no cumple el formato correcto, debe contener solo números y /."),
    Array("persona", "fechaNacimiento_persona", "input", 89, "Cumple todas las validaciones", 'valid', "SEARCH", true, "La fecha de nacimiento es correcta."),

    Array("persona", "direccion_persona", "textarea", 90, "Cumple tamaño máximo 200", 'max_size', "SEARCH", 'direccion_persona_max_size_ko', "La dirección supera el tamaño permitido, debe tener como mucho longitud 200."),
    Array("persona", "direccion_persona", "textarea", 91, "Cumple formato: solo letras (con ñ y acentos), números, puntos, guiones, punto y coma, espacios y /", 'format', "SEARCH", 'direccion_persona_format_ko', "La dirección no cumple el formato correcto, debe contener solo letras (con ñ y acentos), números, puntos, guiones, punto y coma, espacios y /."),
    Array("persona", "direccion_persona", "textarea", 92, "Cumple todas las validaciones", 'valid', "SEARCH", true, "La dirección es correcta."),

    Array("persona", "telefono_persona", "input", 93, "Cumple tamaño máximo 9", 'max_size', "SEARCH", 'telefono_persona_max_size_ko', "El teléfono supera el tamaño permitido, debe tener como mucho longitud 9."),
    Array("persona", "telefono_persona", "input", 94, "Cumple formato: solo números", 'format', "SEARCH", 'telefono_persona_format_ko', "El teléfono no cumple el formato correcto, debe contener solo números."),
    Array("persona", "telefono_persona", "input", 95, "Cumple todas las validaciones", 'valid', "SEARCH", true, "El teléfono es correcto."),

    Array("persona", "email_persona", "input", 96, "Cumple tamaño máximo 45", 'max_size', "SEARCH", 'email_persona_max_size_ko', "El email supera el tamaño permitido, debe tener como mucho longitud 45."),
    Array("persona", "email_persona", "input", 97, "Cumple formato: solo letras, números, @, puntos, guiones y guiones bajos", 'format', "SEARCH", 'email_persona_format_ko', "El email no cumple el formato correcto, debe contener solo letras, números, @, puntos, guiones y guiones bajos."),
    Array("persona", "email_persona", "input", 98, "Cumple todas las validaciones", 'valid', "SEARCH", true, "El email es correcto."),

    Array("persona", "foto_persona", "input", 99, "Cumple tamaño máximo 15", 'max_size', "SEARCH", 'foto_persona_max_size_ko', "La foto supera el tamaño permitido, debe tener como mucho longitud 15."),
    Array("persona", "foto_persona", "input", 100, "Cumple formato: solo letras y puntos", 'format', "SEARCH", 'foto_persona_format_ko', "La foto no cumple el formato correcto, debe contener solo letras y puntos."),
    Array("persona", "foto_persona", "input", 101, "Cumple todas las validaciones", 'valid', "SEARCH", true, "La foto es correcta."),

    Array("persona", "nuevo_foto_persona", "file", 102, "Cumple todas las validaciones", 'valid', "SEARCH", true, "La foto es correcta.")
);

/**
 * Pruebas de persona. Cada elemento es
 * [entidad, campo, nº test, nº prueba, acción, valores de prueba, resultado esperado].
 *
 * @type {Array<Array<(string|number|Object|boolean)>>}
 */
var persona_pruebas = Array(

    //ADD
    Array("persona", "dni", 1, 1, "ADD", {dni: "3456789V"}, 'dni_min_size_ko'),
    Array("persona", "dni", 1, 2, "ADD", {dni: "34567890V"}, true),
    Array("persona", "dni", 2, 3, "ADD", {dni: "345678901V"}, 'dni_max_size_ko'),
    Array("persona", "dni", 2, 4, "ADD", {dni: "34567890V"}, true),
    Array("persona", "dni", 3, 5, "ADD", {dni: "3456789-V"}, 'dni_format_ko'),
    Array("persona", "dni", 3, 6, "ADD", {dni: "34567890V"}, true),
    Array("persona", "dni", 4, 7, "ADD", {dni: "34567890A"}, 'dni_personalized_ko'),
    Array("persona", "dni", 4, 8, "ADD", {dni: "34567890V"}, true),
    Array("persona", "dni", 5, 9, "ADD", {dni: "34567890V"}, true),

    Array("persona", "nombre_persona", 6, 10, "ADD", {nombre_persona: "P"}, 'nombre_persona_min_size_ko'),
    Array("persona", "nombre_persona", 6, 11, "ADD", {nombre_persona: "Pa"}, true),
    Array("persona", "nombre_persona", 7, 12, "ADD", {nombre_persona: "María de los Ángeles Pablo José Fernández Pazo"}, 'nombre_persona_max_size_ko'),
    Array("persona", "nombre_persona", 7, 13, "ADD", {nombre_persona: "María de los Ángeles Pablo José Fernández Paz"}, true),
    Array("persona", "nombre_persona", 8, 14, "ADD", {nombre_persona: "Pabl0"}, 'nombre_persona_format_ko'),
    Array("persona", "nombre_persona", 8, 15, "ADD", {nombre_persona: "Pablo José"}, true),
    Array("persona", "nombre_persona", 9, 16, "ADD", {nombre_persona: "Pablo"}, true),

    Array("persona", "apellidos_persona", 10, 17, "ADD", {apellidos_persona: "Fe"}, 'apellidos_persona_min_size_ko'),
    Array("persona", "apellidos_persona", 10, 18, "ADD", {apellidos_persona: "Fer"}, true),
    Array("persona", "apellidos_persona", 11, 19, "ADD", {apellidos_persona: "Fernández Camino García López Martínez Rodríguez Sánchez Pérez Gómez Díaz Álvarez Muñoz Romeros Rubio"}, 'apellidos_persona_max_size_ko'),
    Array("persona", "apellidos_persona", 11, 20, "ADD", {apellidos_persona: "Fernández Camino García López Martínez Rodríguez Sánchez Pérez Gómez Díaz Álvarez Muñoz Romero Rubio"}, true),
    Array("persona", "apellidos_persona", 12, 21, "ADD", {apellidos_persona: "Fernández Camin0"}, 'apellidos_persona_format_ko'),
    Array("persona", "apellidos_persona", 12, 22, "ADD", {apellidos_persona: "Fernández-Camino"}, true),
    Array("persona", "apellidos_persona", 13, 23, "ADD", {apellidos_persona: "Fernández Camino"}, true),

    Array("persona", "fechaNacimiento_persona", 14, 24, "ADD", {fechaNacimiento_persona: "15-03-2001"}, 'fechaNacimiento_persona_format_ko'),
    Array("persona", "fechaNacimiento_persona", 14, 25, "ADD", {fechaNacimiento_persona: "15/03/2001"}, true),
    Array("persona", "fechaNacimiento_persona", 15, 26, "ADD", {fechaNacimiento_persona: "31/04/2001"}, 'fechaNacimiento_persona_personalized_ko'),
    Array("persona", "fechaNacimiento_persona", 15, 27, "ADD", {fechaNacimiento_persona: "30/04/2001"}, true),
    Array("persona", "fechaNacimiento_persona", 15, 28, "ADD", {fechaNacimiento_persona: "15/03/2099"}, 'fechaNacimiento_persona_personalized_ko'),
    Array("persona", "fechaNacimiento_persona", 15, 29, "ADD", {fechaNacimiento_persona: "15/03/2001"}, true),
    Array("persona", "fechaNacimiento_persona", 16, 30, "ADD", {fechaNacimiento_persona: "15/03/2001"}, true),

    Array("persona", "direccion_persona", 17, 31, "ADD", {direccion_persona: "Rúa Rea 5"}, 'direccion_persona_min_size_ko'),
    Array("persona", "direccion_persona", 17, 32, "ADD", {direccion_persona: "Rúa Real 5"}, true),
    Array("persona", "direccion_persona", 18, 33, "ADD", {direccion_persona: "Avenida de la Constitución número 25 portal 3 escalera B piso 4 puerta 2; Barrio de Teis; Vigo; Pontevedra - Edificio Los Robles junto al Centro de Salud y frente a la parada de autobús de la línea 4/5"}, 'direccion_persona_max_size_ko'),
    Array("persona", "direccion_persona", 18, 34, "ADD", {direccion_persona: "Avenida de la Constitución número 5 portal 3 escalera B piso 4 puerta 2; Barrio de Teis; Vigo; Pontevedra - Edificio Los Robles junto al Centro de Salud y frente a la parada de autobús de la línea 4/5"}, true),
    Array("persona", "direccion_persona", 19, 35, "ADD", {direccion_persona: "Rúa Real 5/2, Vigo"}, 'direccion_persona_format_ko'),
    Array("persona", "direccion_persona", 19, 36, "ADD", {direccion_persona: "Rúa Real 5/2; Vigo"}, true),
    Array("persona", "direccion_persona", 20, 37, "ADD", {direccion_persona: "Rúa Real 5/2; Vigo"}, true),

    Array("persona", "telefono_persona", 21, 38, "ADD", {telefono_persona: "61234567"}, 'telefono_persona_min_size_ko'),
    Array("persona", "telefono_persona", 21, 39, "ADD", {telefono_persona: "612345678"}, true),
    Array("persona", "telefono_persona", 22, 40, "ADD", {telefono_persona: "6123456789"}, 'telefono_persona_max_size_ko'),
    Array("persona", "telefono_persona", 22, 41, "ADD", {telefono_persona: "612345678"}, true),
    Array("persona", "telefono_persona", 23, 42, "ADD", {telefono_persona: "61234567a"}, 'telefono_persona_format_ko'),
    Array("persona", "telefono_persona", 23, 43, "ADD", {telefono_persona: "612345678"}, true),
    Array("persona", "telefono_persona", 24, 44, "ADD", {telefono_persona: "512345678"}, 'telefono_persona_personalized_ko'),
    Array("persona", "telefono_persona", 24, 45, "ADD", {telefono_persona: "612345678"}, true),
    Array("persona", "telefono_persona", 25, 46, "ADD", {telefono_persona: "612345678"}, true),

    Array("persona", "email_persona", 26, 47, "ADD", {email_persona: "a@b.e"}, 'email_persona_min_size_ko'),
    Array("persona", "email_persona", 26, 48, "ADD", {email_persona: "a@b.es"}, true),
    Array("persona", "email_persona", 27, 49, "ADD", {email_persona: "pablo.fernandez.camino.estudiantes@hotmail.com"}, 'email_persona_max_size_ko'),
    Array("persona", "email_persona", 27, 50, "ADD", {email_persona: "pablo.fernandez.camino.estudiante@hotmail.com"}, true),
    Array("persona", "email_persona", 28, 51, "ADD", {email_persona: "pablo.fernandez@gmail"}, 'email_persona_format_ko'),
    Array("persona", "email_persona", 28, 52, "ADD", {email_persona: "pablo.fernandez@gmail.com"}, true),
    Array("persona", "email_persona", 29, 53, "ADD", {email_persona: "pablo.fernandez@gmail.com"}, true),

    Array("persona", "foto_persona", 30, 54, "ADD", {foto_persona: "pe"}, 'foto_persona_min_size_ko'),
    Array("persona", "foto_persona", 30, 55, "ADD", {foto_persona: "p.j"}, true),
    Array("persona", "foto_persona", 31, 56, "ADD", {foto_persona: "perfilpablo.jpeg"}, 'foto_persona_max_size_ko'),
    Array("persona", "foto_persona", 31, 57, "ADD", {foto_persona: "perfilpablo.jpg"}, true),
    Array("persona", "foto_persona", 32, 58, "ADD", {foto_persona: "perfil_1.jpg"}, 'foto_persona_format_ko'),
    Array("persona", "foto_persona", 32, 59, "ADD", {foto_persona: "perfil.jpg"}, true),
    Array("persona", "foto_persona", 33, 60, "ADD", {foto_persona: "perfil.jpg"}, true),

    Array("persona", "nuevo_foto_persona", 34, 61, "ADD", {}, 'nuevo_foto_persona_exist_file_ko'),
    Array("persona", "nuevo_foto_persona", 34, 62, "ADD", {nuevo_foto_persona: {format_name_file: "perfil.jpg", type_file: "image/jpeg", max_size_file: 150000}}, true),
    Array("persona", "nuevo_foto_persona", 35, 63, "ADD", {nuevo_foto_persona: {format_name_file: "perfil.png", type_file: "image/png", max_size_file: 150000}}, 'nuevo_foto_persona_type_file_ko'),
    Array("persona", "nuevo_foto_persona", 35, 64, "ADD", {nuevo_foto_persona: {format_name_file: "perfil.jpg", type_file: "image/jpeg", max_size_file: 150000}}, true),
    Array("persona", "nuevo_foto_persona", 36, 65, "ADD", {nuevo_foto_persona: {format_name_file: "pe", type_file: "image/jpeg", max_size_file: 150000}}, 'nuevo_foto_persona_format_name_file_ko'),
    Array("persona", "nuevo_foto_persona", 36, 66, "ADD", {nuevo_foto_persona: {format_name_file: "perfilpablo.jpeg", type_file: "image/jpeg", max_size_file: 150000}}, 'nuevo_foto_persona_format_name_file_ko'),
    Array("persona", "nuevo_foto_persona", 36, 67, "ADD", {nuevo_foto_persona: {format_name_file: "perfil_1.jpg", type_file: "image/jpeg", max_size_file: 150000}}, 'nuevo_foto_persona_format_name_file_ko'),
    Array("persona", "nuevo_foto_persona", 36, 68, "ADD", {nuevo_foto_persona: {format_name_file: "perfil.jpg", type_file: "image/jpeg", max_size_file: 150000}}, true),
    Array("persona", "nuevo_foto_persona", 37, 69, "ADD", {nuevo_foto_persona: {format_name_file: "perfil.jpg", type_file: "image/jpeg", max_size_file: 2097153}}, 'nuevo_foto_persona_max_size_file_ko'),
    Array("persona", "nuevo_foto_persona", 37, 70, "ADD", {nuevo_foto_persona: {format_name_file: "perfil.jpg", type_file: "image/jpeg", max_size_file: 2097152}}, true),
    Array("persona", "nuevo_foto_persona", 38, 71, "ADD", {nuevo_foto_persona: {format_name_file: "perfil.jpg", type_file: "image/jpeg", max_size_file: 150000}}, true),



    //EDIT
    Array("persona", "dni", 39, 72, "EDIT", {dni: "3456789V"}, 'dni_min_size_ko'),
    Array("persona", "dni", 39, 73, "EDIT", {dni: "34567890V"}, true),
    Array("persona", "dni", 40, 74, "EDIT", {dni: "345678901V"}, 'dni_max_size_ko'),
    Array("persona", "dni", 40, 75, "EDIT", {dni: "34567890V"}, true),
    Array("persona", "dni", 41, 76, "EDIT", {dni: "3456789-V"}, 'dni_format_ko'),
    Array("persona", "dni", 41, 77, "EDIT", {dni: "34567890V"}, true),
    Array("persona", "dni", 42, 78, "EDIT", {dni: "34567890A"}, 'dni_personalized_ko'),
    Array("persona", "dni", 42, 79, "EDIT", {dni: "34567890V"}, true),
    Array("persona", "dni", 43, 80, "EDIT", {dni: "34567890V"}, true),

    Array("persona", "nombre_persona", 44, 81, "EDIT", {nombre_persona: "P"}, 'nombre_persona_min_size_ko'),
    Array("persona", "nombre_persona", 44, 82, "EDIT", {nombre_persona: "Pa"}, true),
    Array("persona", "nombre_persona", 45, 83, "EDIT", {nombre_persona: "María de los Ángeles Pablo José Fernández Pazo"}, 'nombre_persona_max_size_ko'),
    Array("persona", "nombre_persona", 45, 84, "EDIT", {nombre_persona: "María de los Ángeles Pablo José Fernández Paz"}, true),
    Array("persona", "nombre_persona", 46, 85, "EDIT", {nombre_persona: "Pabl0"}, 'nombre_persona_format_ko'),
    Array("persona", "nombre_persona", 46, 86, "EDIT", {nombre_persona: "Pablo José"}, true),
    Array("persona", "nombre_persona", 47, 87, "EDIT", {nombre_persona: "Pablo"}, true),

    Array("persona", "apellidos_persona", 48, 88, "EDIT", {apellidos_persona: "Fe"}, 'apellidos_persona_min_size_ko'),
    Array("persona", "apellidos_persona", 48, 89, "EDIT", {apellidos_persona: "Fer"}, true),
    Array("persona", "apellidos_persona", 49, 90, "EDIT", {apellidos_persona: "Fernández Camino García López Martínez Rodríguez Sánchez Pérez Gómez Díaz Álvarez Muñoz Romeros Rubio"}, 'apellidos_persona_max_size_ko'),
    Array("persona", "apellidos_persona", 49, 91, "EDIT", {apellidos_persona: "Fernández Camino García López Martínez Rodríguez Sánchez Pérez Gómez Díaz Álvarez Muñoz Romero Rubio"}, true),
    Array("persona", "apellidos_persona", 50, 92, "EDIT", {apellidos_persona: "Fernández Camin0"}, 'apellidos_persona_format_ko'),
    Array("persona", "apellidos_persona", 50, 93, "EDIT", {apellidos_persona: "Fernández-Camino"}, true),
    Array("persona", "apellidos_persona", 51, 94, "EDIT", {apellidos_persona: "Fernández Camino"}, true),

    Array("persona", "fechaNacimiento_persona", 52, 95, "EDIT", {fechaNacimiento_persona: "15-03-2001"}, 'fechaNacimiento_persona_format_ko'),
    Array("persona", "fechaNacimiento_persona", 52, 96, "EDIT", {fechaNacimiento_persona: "15/03/2001"}, true),
    Array("persona", "fechaNacimiento_persona", 53, 97, "EDIT", {fechaNacimiento_persona: "31/04/2001"}, 'fechaNacimiento_persona_personalized_ko'),
    Array("persona", "fechaNacimiento_persona", 53, 98, "EDIT", {fechaNacimiento_persona: "30/04/2001"}, true),
    Array("persona", "fechaNacimiento_persona", 53, 99, "EDIT", {fechaNacimiento_persona: "15/03/2099"}, 'fechaNacimiento_persona_personalized_ko'),
    Array("persona", "fechaNacimiento_persona", 53, 100, "EDIT", {fechaNacimiento_persona: "15/03/2001"}, true),
    Array("persona", "fechaNacimiento_persona", 54, 101, "EDIT", {fechaNacimiento_persona: "15/03/2001"}, true),

    Array("persona", "direccion_persona", 55, 102, "EDIT", {direccion_persona: "Rúa Rea 5"}, 'direccion_persona_min_size_ko'),
    Array("persona", "direccion_persona", 55, 103, "EDIT", {direccion_persona: "Rúa Real 5"}, true),
    Array("persona", "direccion_persona", 56, 104, "EDIT", {direccion_persona: "Avenida de la Constitución número 25 portal 3 escalera B piso 4 puerta 2; Barrio de Teis; Vigo; Pontevedra - Edificio Los Robles junto al Centro de Salud y frente a la parada de autobús de la línea 4/5"}, 'direccion_persona_max_size_ko'),
    Array("persona", "direccion_persona", 56, 105, "EDIT", {direccion_persona: "Avenida de la Constitución número 5 portal 3 escalera B piso 4 puerta 2; Barrio de Teis; Vigo; Pontevedra - Edificio Los Robles junto al Centro de Salud y frente a la parada de autobús de la línea 4/5"}, true),
    Array("persona", "direccion_persona", 57, 106, "EDIT", {direccion_persona: "Rúa Real 5/2, Vigo"}, 'direccion_persona_format_ko'),
    Array("persona", "direccion_persona", 57, 107, "EDIT", {direccion_persona: "Rúa Real 5/2; Vigo"}, true),
    Array("persona", "direccion_persona", 58, 108, "EDIT", {direccion_persona: "Rúa Real 5/2; Vigo"}, true),

    Array("persona", "telefono_persona", 59, 109, "EDIT", {telefono_persona: "61234567"}, 'telefono_persona_min_size_ko'),
    Array("persona", "telefono_persona", 59, 110, "EDIT", {telefono_persona: "612345678"}, true),
    Array("persona", "telefono_persona", 60, 111, "EDIT", {telefono_persona: "6123456789"}, 'telefono_persona_max_size_ko'),
    Array("persona", "telefono_persona", 60, 112, "EDIT", {telefono_persona: "612345678"}, true),
    Array("persona", "telefono_persona", 61, 113, "EDIT", {telefono_persona: "61234567a"}, 'telefono_persona_format_ko'),
    Array("persona", "telefono_persona", 61, 114, "EDIT", {telefono_persona: "612345678"}, true),
    Array("persona", "telefono_persona", 62, 115, "EDIT", {telefono_persona: "512345678"}, 'telefono_persona_personalized_ko'),
    Array("persona", "telefono_persona", 62, 116, "EDIT", {telefono_persona: "612345678"}, true),
    Array("persona", "telefono_persona", 63, 117, "EDIT", {telefono_persona: "612345678"}, true),

    Array("persona", "email_persona", 64, 118, "EDIT", {email_persona: "a@b.e"}, 'email_persona_min_size_ko'),
    Array("persona", "email_persona", 64, 119, "EDIT", {email_persona: "a@b.es"}, true),
    Array("persona", "email_persona", 65, 120, "EDIT", {email_persona: "pablo.fernandez.camino.estudiantes@hotmail.com"}, 'email_persona_max_size_ko'),
    Array("persona", "email_persona", 65, 121, "EDIT", {email_persona: "pablo.fernandez.camino.estudiante@hotmail.com"}, true),
    Array("persona", "email_persona", 66, 122, "EDIT", {email_persona: "pablo.fernandez@gmail"}, 'email_persona_format_ko'),
    Array("persona", "email_persona", 66, 123, "EDIT", {email_persona: "pablo.fernandez@gmail.com"}, true),
    Array("persona", "email_persona", 67, 124, "EDIT", {email_persona: "pablo.fernandez@gmail.com"}, true),

    Array("persona", "foto_persona", 68, 125, "EDIT", {foto_persona: "pe"}, 'foto_persona_min_size_ko'),
    Array("persona", "foto_persona", 68, 126, "EDIT", {foto_persona: "p.j"}, true),
    Array("persona", "foto_persona", 69, 127, "EDIT", {foto_persona: "perfilpablo.jpeg"}, 'foto_persona_max_size_ko'),
    Array("persona", "foto_persona", 69, 128, "EDIT", {foto_persona: "perfilpablo.jpg"}, true),
    Array("persona", "foto_persona", 70, 129, "EDIT", {foto_persona: "perfil_1.jpg"}, 'foto_persona_format_ko'),
    Array("persona", "foto_persona", 70, 130, "EDIT", {foto_persona: "perfil.jpg"}, true),
    Array("persona", "foto_persona", 71, 131, "EDIT", {foto_persona: "perfil.jpg"}, true),

    Array("persona", "nuevo_foto_persona", 72, 132, "EDIT", {}, true),
    Array("persona", "nuevo_foto_persona", 72, 133, "EDIT", {nuevo_foto_persona: {format_name_file: "perfil.jpg", type_file: "image/jpeg", max_size_file: 150000}}, true),
    Array("persona", "nuevo_foto_persona", 73, 134, "EDIT", {nuevo_foto_persona: {format_name_file: "perfil.png", type_file: "image/png", max_size_file: 150000}}, 'nuevo_foto_persona_type_file_ko'),
    Array("persona", "nuevo_foto_persona", 73, 135, "EDIT", {nuevo_foto_persona: {format_name_file: "perfil.jpg", type_file: "image/jpeg", max_size_file: 150000}}, true),
    Array("persona", "nuevo_foto_persona", 74, 136, "EDIT", {nuevo_foto_persona: {format_name_file: "pe", type_file: "image/jpeg", max_size_file: 150000}}, 'nuevo_foto_persona_format_name_file_ko'),
    Array("persona", "nuevo_foto_persona", 74, 137, "EDIT", {nuevo_foto_persona: {format_name_file: "perfilpablo.jpeg", type_file: "image/jpeg", max_size_file: 150000}}, 'nuevo_foto_persona_format_name_file_ko'),
    Array("persona", "nuevo_foto_persona", 74, 138, "EDIT", {nuevo_foto_persona: {format_name_file: "perfil_1.jpg", type_file: "image/jpeg", max_size_file: 150000}}, 'nuevo_foto_persona_format_name_file_ko'),
    Array("persona", "nuevo_foto_persona", 74, 139, "EDIT", {nuevo_foto_persona: {format_name_file: "perfil.jpg", type_file: "image/jpeg", max_size_file: 150000}}, true),
    Array("persona", "nuevo_foto_persona", 75, 140, "EDIT", {nuevo_foto_persona: {format_name_file: "perfil.jpg", type_file: "image/jpeg", max_size_file: 2097153}}, 'nuevo_foto_persona_max_size_file_ko'),
    Array("persona", "nuevo_foto_persona", 75, 141, "EDIT", {nuevo_foto_persona: {format_name_file: "perfil.jpg", type_file: "image/jpeg", max_size_file: 2097152}}, true),
    Array("persona", "nuevo_foto_persona", 76, 142, "EDIT", {nuevo_foto_persona: {format_name_file: "perfil.jpg", type_file: "image/jpeg", max_size_file: 150000}}, true),



    //SEARCH
    Array("persona", "dni", 77, 143, "SEARCH", {dni: "345678901V"}, 'dni_max_size_ko'),
    Array("persona", "dni", 77, 144, "SEARCH", {dni: "34567890V"}, true),
    Array("persona", "dni", 78, 145, "SEARCH", {dni: "3456-890V"}, 'dni_format_ko'),
    Array("persona", "dni", 78, 146, "SEARCH", {dni: "3456"}, true),
    Array("persona", "dni", 79, 147, "SEARCH", {dni: "34567890V"}, true),

    Array("persona", "nombre_persona", 80, 148, "SEARCH", {nombre_persona: "María de los Ángeles Pablo José Fernández Pazo"}, 'nombre_persona_max_size_ko'),
    Array("persona", "nombre_persona", 80, 149, "SEARCH", {nombre_persona: "María de los Ángeles Pablo José Fernández Paz"}, true),
    Array("persona", "nombre_persona", 81, 150, "SEARCH", {nombre_persona: "Pabl0"}, 'nombre_persona_format_ko'),
    Array("persona", "nombre_persona", 81, 151, "SEARCH", {nombre_persona: "Pablo José"}, true),
    Array("persona", "nombre_persona", 82, 152, "SEARCH", {nombre_persona: "Pablo"}, true),

    Array("persona", "apellidos_persona", 83, 153, "SEARCH", {apellidos_persona: "Fernández Camino García López Martínez Rodríguez Sánchez Pérez Gómez Díaz Álvarez Muñoz Romeros Rubio"}, 'apellidos_persona_max_size_ko'),
    Array("persona", "apellidos_persona", 83, 154, "SEARCH", {apellidos_persona: "Fernández Camino García López Martínez Rodríguez Sánchez Pérez Gómez Díaz Álvarez Muñoz Romero Rubio"}, true),
    Array("persona", "apellidos_persona", 84, 155, "SEARCH", {apellidos_persona: "Fernández Camin0"}, 'apellidos_persona_format_ko'),
    Array("persona", "apellidos_persona", 84, 156, "SEARCH", {apellidos_persona: "Fernández-Camino"}, true),
    Array("persona", "apellidos_persona", 85, 157, "SEARCH", {apellidos_persona: "Fernández Camino"}, true),

    Array("persona", "fechaNacimiento_persona", 86, 158, "SEARCH", {fechaNacimiento_persona: "15/03/20011"}, 'fechaNacimiento_persona_max_size_ko'),
    Array("persona", "fechaNacimiento_persona", 86, 159, "SEARCH", {fechaNacimiento_persona: "15/03/2001"}, true),
    Array("persona", "fechaNacimiento_persona", 87, 160, "SEARCH", {fechaNacimiento_persona: "31/04/2001"}, 'fechaNacimiento_persona_personalized_ko'),
    Array("persona", "fechaNacimiento_persona", 87, 161, "SEARCH", {fechaNacimiento_persona: "03/2001"}, true),
    Array("persona", "fechaNacimiento_persona", 88, 162, "SEARCH", {fechaNacimiento_persona: "15-03"}, 'fechaNacimiento_persona_format_ko'),
    Array("persona", "fechaNacimiento_persona", 88, 163, "SEARCH", {fechaNacimiento_persona: "15/03"}, true),
    Array("persona", "fechaNacimiento_persona", 89, 164, "SEARCH", {fechaNacimiento_persona: "15/03/2001"}, true),

    Array("persona", "direccion_persona", 90, 165, "SEARCH", {direccion_persona: "Avenida de la Constitución número 25 portal 3 escalera B piso 4 puerta 2; Barrio de Teis; Vigo; Pontevedra - Edificio Los Robles junto al Centro de Salud y frente a la parada de autobús de la línea 4/5"}, 'direccion_persona_max_size_ko'),
    Array("persona", "direccion_persona", 90, 166, "SEARCH", {direccion_persona: "Avenida de la Constitución número 5 portal 3 escalera B piso 4 puerta 2; Barrio de Teis; Vigo; Pontevedra - Edificio Los Robles junto al Centro de Salud y frente a la parada de autobús de la línea 4/5"}, true),
    Array("persona", "direccion_persona", 91, 167, "SEARCH", {direccion_persona: "Rúa Real 5/2, Vigo"}, 'direccion_persona_format_ko'),
    Array("persona", "direccion_persona", 91, 168, "SEARCH", {direccion_persona: "Rúa Real 5/2; Vigo"}, true),
    Array("persona", "direccion_persona", 92, 169, "SEARCH", {direccion_persona: "Rúa Real 5/2; Vigo"}, true),

    Array("persona", "telefono_persona", 93, 170, "SEARCH", {telefono_persona: "6123456789"}, 'telefono_persona_max_size_ko'),
    Array("persona", "telefono_persona", 93, 171, "SEARCH", {telefono_persona: "612345678"}, true),
    Array("persona", "telefono_persona", 94, 172, "SEARCH", {telefono_persona: "612 345"}, 'telefono_persona_format_ko'),
    Array("persona", "telefono_persona", 94, 173, "SEARCH", {telefono_persona: "612"}, true),
    Array("persona", "telefono_persona", 95, 174, "SEARCH", {telefono_persona: "612345678"}, true),

    Array("persona", "email_persona", 96, 175, "SEARCH", {email_persona: "pablo.fernandez.camino.estudiantes@hotmail.com"}, 'email_persona_max_size_ko'),
    Array("persona", "email_persona", 96, 176, "SEARCH", {email_persona: "pablo.fernandez.camino.estudiante@hotmail.com"}, true),
    Array("persona", "email_persona", 97, 177, "SEARCH", {email_persona: "pablo.fernandez#gmail"}, 'email_persona_format_ko'),
    Array("persona", "email_persona", 97, 178, "SEARCH", {email_persona: "pablo.fernandez@gm"}, true),
    Array("persona", "email_persona", 98, 179, "SEARCH", {email_persona: "pablo.fernandez@gmail.com"}, true),

    Array("persona", "foto_persona", 99, 180, "SEARCH", {foto_persona: "perfilpablo.jpeg"}, 'foto_persona_max_size_ko'),
    Array("persona", "foto_persona", 99, 181, "SEARCH", {foto_persona: "perfilpablo.jpg"}, true),
    Array("persona", "foto_persona", 100, 182, "SEARCH", {foto_persona: "perfil_1.jpg"}, 'foto_persona_format_ko'),
    Array("persona", "foto_persona", 100, 183, "SEARCH", {foto_persona: "perfil.jpg"}, true),
    Array("persona", "foto_persona", 101, 184, "SEARCH", {foto_persona: "perfil.jpg"}, true),

    Array("persona", "nuevo_foto_persona", 102, 185, "SEARCH", {}, true)
);
