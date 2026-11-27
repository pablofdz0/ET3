/**
 * Definición de tests y pruebas de validación de la entidad rolaccionfuncionalidad.
 *
 * @file rolaccionfuncionalidad_tests.js
 */

/**
 * Definición de los tests de rolaccionfuncionalidad. Cada elemento es
 * [entidad, campo, tag, nº test, descripción, tipo de comprobación, acción, resultado esperado, mensaje].
 *
 * @type {Array<Array<(string|number|boolean)>>}
 */
var rolaccionfuncionalidad_def_tests = Array(

    //SEARCH
    Array("rolaccionfuncionalidad", "id_funcionalidad", "select", 1, "Cumple tamaño máximo 11", 'max_size', "SEARCH", 'id_funcionalidad_max_size_ko', "El id de la funcionalidad supera el tamaño permitido, debe tener como mucho longitud 11."),
    Array("rolaccionfuncionalidad", "id_funcionalidad", "select", 2, "Cumple formato: solo números", 'format', "SEARCH", 'id_funcionalidad_format_ko', "El id de la funcionalidad no cumple el formato correcto, debe contener solo números."),
    Array("rolaccionfuncionalidad", "id_funcionalidad", "select", 3, "Cumple todas las validaciones", 'valid', "SEARCH", true, "El id de la funcionalidad es correcto."),

    Array("rolaccionfuncionalidad", "id_accion", "select", 4, "Cumple tamaño máximo 11", 'max_size', "SEARCH", 'id_accion_max_size_ko', "El id de la acción supera el tamaño permitido, debe tener como mucho longitud 11."),
    Array("rolaccionfuncionalidad", "id_accion", "select", 5, "Cumple formato: solo números", 'format', "SEARCH", 'id_accion_format_ko', "El id de la acción no cumple el formato correcto, debe contener solo números."),
    Array("rolaccionfuncionalidad", "id_accion", "select", 6, "Cumple todas las validaciones", 'valid', "SEARCH", true, "El id de la acción es correcto."),

    Array("rolaccionfuncionalidad", "id_rol", "select", 7, "Cumple tamaño máximo 11", 'max_size', "SEARCH", 'id_rol_max_size_ko', "El id del rol supera el tamaño permitido, debe tener como mucho longitud 11."),
    Array("rolaccionfuncionalidad", "id_rol", "select", 8, "Cumple formato: solo números", 'format', "SEARCH", 'id_rol_format_ko', "El id del rol no cumple el formato correcto, debe contener solo números."),
    Array("rolaccionfuncionalidad", "id_rol", "select", 9, "Cumple todas las validaciones", 'valid', "SEARCH", true, "El id del rol es correcto.")
);

/**
 * Pruebas de rolaccionfuncionalidad. Cada elemento es
 * [entidad, campo, nº test, nº prueba, acción, valores de prueba, resultado esperado].
 *
 * @type {Array<Array<(string|number|Object|boolean)>>}
 */
var rolaccionfuncionalidad_pruebas = Array(

    //SEARCH
    Array("rolaccionfuncionalidad", "id_funcionalidad", 1, 1, "SEARCH", {id_funcionalidad: "123456789012"}, 'id_funcionalidad_max_size_ko'),
    Array("rolaccionfuncionalidad", "id_funcionalidad", 1, 2, "SEARCH", {id_funcionalidad: "12345678901"}, true),
    Array("rolaccionfuncionalidad", "id_funcionalidad", 2, 3, "SEARCH", {id_funcionalidad: "14a"}, 'id_funcionalidad_format_ko'),
    Array("rolaccionfuncionalidad", "id_funcionalidad", 2, 4, "SEARCH", {id_funcionalidad: "14"}, true),
    Array("rolaccionfuncionalidad", "id_funcionalidad", 3, 5, "SEARCH", {id_funcionalidad: "14"}, true),

    Array("rolaccionfuncionalidad", "id_accion", 4, 6, "SEARCH", {id_accion: "123456789012"}, 'id_accion_max_size_ko'),
    Array("rolaccionfuncionalidad", "id_accion", 4, 7, "SEARCH", {id_accion: "12345678901"}, true),
    Array("rolaccionfuncionalidad", "id_accion", 5, 8, "SEARCH", {id_accion: "25a"}, 'id_accion_format_ko'),
    Array("rolaccionfuncionalidad", "id_accion", 5, 9, "SEARCH", {id_accion: "25"}, true),
    Array("rolaccionfuncionalidad", "id_accion", 6, 10, "SEARCH", {id_accion: "25"}, true),

    Array("rolaccionfuncionalidad", "id_rol", 7, 11, "SEARCH", {id_rol: "123456789012"}, 'id_rol_max_size_ko'),
    Array("rolaccionfuncionalidad", "id_rol", 7, 12, "SEARCH", {id_rol: "12345678901"}, true),
    Array("rolaccionfuncionalidad", "id_rol", 8, 13, "SEARCH", {id_rol: "3a"}, 'id_rol_format_ko'),
    Array("rolaccionfuncionalidad", "id_rol", 8, 14, "SEARCH", {id_rol: "3"}, true),
    Array("rolaccionfuncionalidad", "id_rol", 9, 15, "SEARCH", {id_rol: "3"}, true)
);