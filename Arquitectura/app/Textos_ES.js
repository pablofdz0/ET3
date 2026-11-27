/**
 * Textos de la interfaz y mensajes de error en español.
 *
 * @file Textos_ES.js
 */

/**
 * Traducciones al español: clave (clase html o código de error) → texto.
 *
 * @type {Object<string, string>}
 */
var textos_ES = {

	'text_titulo_app': 'Interfaz ET2 IU',
	'text_titulo_menu': 'Opciones Menú',
	'text_titulo_pie': 'Pie de página',
	'label_seleccioncolumnas': 'Seleccionar columnas',

	
	'true': 'Valor correcto',

	
	'EDIT': 'Editar',
	'DELETE': 'Borrar',
	'SHOWCURRENT': 'Ver',

	'text_test_titulo': 'Resultado de pruebas',
	'text_test_total': 'Total',
	'text_test_correctas': 'Correctas',
	'text_test_incorrectas': 'Incorrectas',
	'text_test_sintraduccion': 'Sin traducción',
	'text_test_sintraduccion_valor': 'sin traducción',
	'text_test_ventana_bloqueada': 'El navegador ha bloqueado la ventana de resultados. Permite las ventanas emergentes para este sitio.',
	'text_test_CORRECTO': 'CORRECTO',
	'text_test_INCORRECTO': 'INCORRECTO',
	'text_test_col_entidad': 'Entidad',
	'text_test_col_campo': 'Campo',
	'text_test_col_NumDef': 'Nº test',
	'text_test_col_NumPrueba': 'Nº prueba',
	'text_test_col_descripcion': 'Descripción',
	'text_test_col_accion': 'Acción',
	'text_test_col_valorprueba': 'Valor prueba',
	'text_test_col_respuestaesperada': 'Resultado esperado',
	'text_test_col_resultadoprueba': 'Resultado obtenido',
	'text_test_col_pruebastatus': 'Estado',
	'text_test_col_traduccionError': 'Mensaje',
	'text_test_desc_min_size': 'Cumple tamaño mínimo',
	'text_test_desc_max_size': 'Cumple tamaño máximo',
	'text_test_desc_format': 'Cumple formato',
	'text_test_desc_personalized': 'Cumple validación personalizada',
	'text_test_desc_valid': 'Cumple todas las validaciones',
	'text_test_desc_exist_file': 'Cumple la condición de selección de fichero',
	'text_test_desc_type_file': 'Cumple tipo de fichero',
	'text_test_desc_format_name_file': 'Cumple formato del nombre del fichero',
	'text_test_desc_max_size_file': 'Cumple tamaño máximo de fichero',

	
	'text_menu_persona': 'Gestionar personas',
	'text_menu_usuario': 'Gestionar usuarios',
	'text_menu_rol': 'Gestionar roles',
	'text_menu_accion': 'Gestionar acciones',
	'text_menu_funcionalidad': 'Gestionar funcionalidades',
	'text_menu_funcionalidad_accion': 'Gestionar acciones de funcionalidades',
	'text_menu_rolaccionfuncionalidad': 'Gestionar permisos de roles',

	'text_titulo_page_persona': 'Gestión de Personas',
	'text_contenido_titulo_form_persona_ADD': 'Formulario Alta Persona',
	'text_contenido_titulo_form_persona_EDIT': 'Formulario Modificación Persona',
	'text_contenido_titulo_form_persona_DELETE': 'Formulario Eliminación Persona',
	'text_contenido_titulo_form_persona_SHOWCURRENT': 'Formulario Detalle Persona',
	'text_contenido_titulo_form_persona_SEARCH': 'Formulario Búsqueda Persona',

	
	'dni': 'DNI',
	'nombre_persona': 'Nombre',
	'apellidos_persona': 'Apellidos',
	'fechaNacimiento_persona': 'Fecha de nacimiento',
	'direccion_persona': 'Dirección',
	'telefono_persona': 'Teléfono',
	'email_persona': 'Email',
	'foto_persona': 'Foto',

	
	'label_dni': 'DNI',
	'label_nombre_persona': 'Nombre',
	'label_apellidos_persona': 'Apellidos',
	'label_fechaNacimiento_persona': 'Fecha de nacimiento',
	'label_direccion_persona': 'Dirección',
	'label_telefono_persona': 'Teléfono',
	'label_email_persona': 'Email',
	'label_foto_persona': 'Foto',
	'label_nuevo_foto_persona': 'Nueva foto',

	
	'dni_min_size_ko': 'El DNI es demasiado corto, debe tener al menos longitud 9.',
	'dni_max_size_ko': 'El DNI supera el tamaño permitido, debe tener como mucho longitud 9.',
	'dni_format_ko': 'El DNI no cumple el formato correcto, debe contener 8 números seguidos de una letra mayúscula (en búsqueda, solo números y letras mayúsculas).',
	'dni_personalized_ko': 'El DNI no es válido, la letra no corresponde con el número.',

	
	'nombre_persona_min_size_ko': 'El nombre es demasiado corto, debe tener al menos longitud 2.',
	'nombre_persona_max_size_ko': 'El nombre supera el tamaño permitido, debe tener como mucho longitud 45.',
	'nombre_persona_format_ko': 'El nombre no cumple el formato correcto, debe contener solo letras (con ñ y acentos), puntos, guiones y espacios.',

	
	'apellidos_persona_min_size_ko': 'Los apellidos son demasiado cortos, debe tener al menos longitud 3.',
	'apellidos_persona_max_size_ko': 'Los apellidos superan el tamaño permitido, debe tener como mucho longitud 100.',
	'apellidos_persona_format_ko': 'Los apellidos no cumplen el formato correcto, debe contener solo letras (con ñ y acentos), puntos, guiones y espacios.',

	
	'fechaNacimiento_persona_max_size_ko': 'La fecha de nacimiento supera el tamaño permitido, debe tener como mucho longitud 10.',
	'fechaNacimiento_persona_format_ko': 'La fecha de nacimiento no cumple el formato correcto, debe tener el formato dd/mm/aaaa (en búsqueda, solo números y /).',
	'fechaNacimiento_persona_personalized_ko': 'La fecha de nacimiento no es válida, debe ser una fecha existente y no posterior a hoy (en búsqueda, si se escribe completa, debe ser una fecha existente).',

	
	'direccion_persona_min_size_ko': 'La dirección es demasiado corta, debe tener al menos longitud 10.',
	'direccion_persona_max_size_ko': 'La dirección supera el tamaño permitido, debe tener como mucho longitud 200.',
	'direccion_persona_format_ko': 'La dirección no cumple el formato correcto, debe contener solo letras (con ñ y acentos), números, puntos, guiones, punto y coma, espacios y /.',

	
	'telefono_persona_min_size_ko': 'El teléfono es demasiado corto, debe tener al menos longitud 9.',
	'telefono_persona_max_size_ko': 'El teléfono supera el tamaño permitido, debe tener como mucho longitud 9.',
	'telefono_persona_format_ko': 'El teléfono no cumple el formato correcto, debe contener solo números.',
	'telefono_persona_personalized_ko': 'El teléfono no es válido, debe empezar por 6, 7, 8 o 9.',

	
	'email_persona_min_size_ko': 'El email es demasiado corto, debe tener al menos longitud 6.',
	'email_persona_max_size_ko': 'El email supera el tamaño permitido, debe tener como mucho longitud 45.',
	'email_persona_format_ko': 'El email no cumple el formato correcto, debe tener el formato usuario@dominio.ext (en búsqueda, solo letras, números, @, puntos, guiones y guiones bajos).',

	
	'foto_persona_min_size_ko': 'El nombre de la foto es demasiado corto, debe tener al menos longitud 3.',
	'foto_persona_max_size_ko': 'El nombre de la foto supera el tamaño permitido, debe tener como mucho longitud 15.',
	'foto_persona_format_ko': 'El nombre de la foto no cumple el formato correcto, debe contener solo letras y puntos.',

	
	'nuevo_foto_persona_exist_file_ko': 'Debe seleccionar una foto.',
	'nuevo_foto_persona_type_file_ko': 'La foto debe ser un fichero jpg o jpeg.',
	'nuevo_foto_persona_format_name_file_ko': 'El nombre de la foto no es correcto, debe contener solo letras y puntos y tener entre 3 y 15 caracteres.',
	'nuevo_foto_persona_max_size_file_ko': 'La foto supera el tamaño permitido, debe ocupar como mucho 2 MB.',

	'text_titulo_page_usuario': 'Gestión de Usuarios',
	'text_contenido_titulo_form_usuario_ADD': 'Formulario Alta Usuario',
	'text_contenido_titulo_form_usuario_EDIT': 'Formulario Modificación Usuario',
	'text_contenido_titulo_form_usuario_DELETE': 'Formulario Eliminación Usuario',
	'text_contenido_titulo_form_usuario_SHOWCURRENT': 'Formulario Detalle Usuario',
	'text_contenido_titulo_form_usuario_SEARCH': 'Formulario Búsqueda Usuario',

	
	'usuario': 'Usuario',
	'contrasena': 'Contraseña',
	'id_rol': 'Rol',

	
	'label_usuario': 'Usuario',
	'label_contrasena': 'Contraseña',
	'label_id_rol': 'Rol',

	
	'usuario_min_size_ko': 'El usuario es demasiado corto, debe tener al menos longitud 5.',
	'usuario_max_size_ko': 'El usuario supera el tamaño permitido, debe tener como mucho longitud 45.',
	'usuario_format_ko': 'El usuario no cumple el formato correcto, debe contener solo letras sin ñ ni acentos.',

	
	'contrasena_min_size_ko': 'La contraseña es demasiado corta, debe tener al menos longitud 8.',
	'contrasena_max_size_ko': 'La contraseña supera el tamaño permitido, debe tener como mucho longitud 45.',
	'contrasena_format_ko': 'La contraseña no cumple el formato correcto, debe contener solo letras sin ñ ni acentos.',

	
	'id_rol_min_size_ko': 'El id del rol es demasiado corto, debe tener al menos longitud 1.',
	'id_rol_max_size_ko': 'El id del rol supera el tamaño permitido, debe tener como mucho longitud 11.',
	'id_rol_format_ko': 'El id del rol no cumple el formato correcto, debe contener solo números.',

	'text_titulo_page_rol': 'Gestión de Roles',
	'text_contenido_titulo_form_rol_ADD': 'Formulario Alta Rol',
	'text_contenido_titulo_form_rol_EDIT': 'Formulario Modificación Rol',
	'text_contenido_titulo_form_rol_DELETE': 'Formulario Eliminación Rol',
	'text_contenido_titulo_form_rol_SHOWCURRENT': 'Formulario Detalle Rol',
	'text_contenido_titulo_form_rol_SEARCH': 'Formulario Búsqueda Rol',

	
	'rol_name': 'Nombre rol',
	'rol_description': 'Descripción rol',

	
	'label_rol_name': 'Nombre rol',
	'label_rol_description': 'Descripción rol',

	
	'rol_name_min_size_ko': 'El nombre del rol es demasiado corto, debe tener al menos longitud 5.',
	'rol_name_max_size_ko': 'El nombre del rol supera el tamaño permitido, debe tener como mucho longitud 48.',
	'rol_name_format_ko': 'El nombre del rol no cumple el formato correcto, debe contener solo letras.',
	'rol_description_min_size_ko': 'La descripción del rol es demasiado corta, debe tener al menos longitud 5.',
	'rol_description_max_size_ko': 'La descripción del rol supera el tamaño permitido, debe tener como mucho longitud 200.',
	'rol_description_format_ko': 'La descripción del rol no cumple el formato correcto, debe contener solo letras (incluida la ñ), espacios y signos de puntuación.',

	'text_titulo_page_accion': 'Gestión de Acciones',
	'text_contenido_titulo_form_accion_ADD': 'Formulario Alta Acción',
	'text_contenido_titulo_form_accion_EDIT': 'Formulario Modificación Acción',
	'text_contenido_titulo_form_accion_DELETE': 'Formulario Eliminación Acción',
	'text_contenido_titulo_form_accion_SHOWCURRENT': 'Formulario Detalle Acción',
	'text_contenido_titulo_form_accion_SEARCH': 'Formulario Búsqueda Acción',

	
	'id_accion': 'Acción',
	'nombre_accion': 'Nombre acción',
	'descrip_accion': 'Descripción acción',

	
	'label_id_accion': 'Acción',
	'label_nombre_accion': 'Nombre acción',
	'label_descrip_accion': 'Descripción acción',

	
	'id_accion_min_size_ko': 'El id de la acción es demasiado corto, debe tener al menos longitud 1.',
	'id_accion_max_size_ko': 'El id de la acción supera el tamaño permitido, debe tener como mucho longitud 11.',
	'id_accion_format_ko': 'El id de la acción no cumple el formato correcto, debe contener solo números.',
	'nombre_accion_min_size_ko': 'El nombre de la acción es demasiado corto, debe tener al menos longitud 5.',
	'nombre_accion_max_size_ko': 'El nombre de la acción supera el tamaño permitido, debe tener como mucho longitud 48.',
	'nombre_accion_format_ko': 'El nombre de la acción no cumple el formato correcto, debe contener solo letras (incluida la ñ).',
	'descrip_accion_min_size_ko': 'La descripción de la acción es demasiado corta, debe tener al menos longitud 5.',
	'descrip_accion_max_size_ko': 'La descripción de la acción supera el tamaño permitido, debe tener como mucho longitud 200.',
	'descrip_accion_format_ko': 'La descripción de la acción no cumple el formato correcto, debe contener solo letras (incluida la ñ), espacios y signos de puntuación.',

	'text_titulo_page_funcionalidad': 'Gestión de Funcionalidades',
	'text_contenido_titulo_form_funcionalidad_ADD': 'Formulario Alta Funcionalidad',
	'text_contenido_titulo_form_funcionalidad_EDIT': 'Formulario Modificación Funcionalidad',
	'text_contenido_titulo_form_funcionalidad_DELETE': 'Formulario Eliminación Funcionalidad',
	'text_contenido_titulo_form_funcionalidad_SHOWCURRENT': 'Formulario Detalle Funcionalidad',
	'text_contenido_titulo_form_funcionalidad_SEARCH': 'Formulario Búsqueda Funcionalidad',

	
	'id_funcionalidad': 'Funcionalidad',
	'nombre_funcionalidad': 'Nombre funcionalidad',
	'descrip_funcionalidad': 'Descripción funcionalidad',

	
	'label_id_funcionalidad': 'Funcionalidad',
	'label_nombre_funcionalidad': 'Nombre funcionalidad',
	'label_descrip_funcionalidad': 'Descripción funcionalidad',

	
	'id_funcionalidad_min_size_ko': 'El id de la funcionalidad es demasiado corto, debe tener al menos longitud 1.',
	'id_funcionalidad_max_size_ko': 'El id de la funcionalidad supera el tamaño permitido, debe tener como mucho longitud 11.',
	'id_funcionalidad_format_ko': 'El id de la funcionalidad no cumple el formato correcto, debe contener solo números.',
	'nombre_funcionalidad_min_size_ko': 'El nombre de la funcionalidad es demasiado corto, debe tener al menos longitud 5.',
	'nombre_funcionalidad_max_size_ko': 'El nombre de la funcionalidad supera el tamaño permitido, debe tener como mucho longitud 48.',
	'nombre_funcionalidad_format_ko': 'El nombre de la funcionalidad no cumple el formato correcto, debe contener solo letras (incluida la ñ).',
	'descrip_funcionalidad_min_size_ko': 'La descripción de la funcionalidad es demasiado corta, debe tener al menos longitud 5.',
	'descrip_funcionalidad_max_size_ko': 'La descripción de la funcionalidad supera el tamaño permitido, debe tener como mucho longitud 200.',
	'descrip_funcionalidad_format_ko': 'La descripción de la funcionalidad no cumple el formato correcto, debe contener solo letras (incluida la ñ), espacios y signos de puntuación.',

	'text_titulo_page_funcionalidad_accion': 'Gestión de Acciones de Funcionalidades',
	'text_contenido_titulo_form_funcionalidad_accion_ADD': 'Asignar acciones a funcionalidades',
	'text_matriz_ayuda_funcionalidad_accion': 'Marque o desmarque una casilla para asignar o quitar la acción a la funcionalidad. Los cambios se guardan al momento.',
	'text_matriz_esquina_funcionalidad_accion': 'Funcionalidad / Acción',
	'text_contenido_titulo_form_funcionalidad_accion_EDIT': 'Formulario Modificación Acción de Funcionalidad',
	'text_contenido_titulo_form_funcionalidad_accion_DELETE': 'Formulario Eliminación Acción de Funcionalidad',
	'text_contenido_titulo_form_funcionalidad_accion_SHOWCURRENT': 'Formulario Detalle Acción de Funcionalidad',
	'text_contenido_titulo_form_funcionalidad_accion_SEARCH': 'Formulario Búsqueda Acción de Funcionalidad',

	'text_titulo_page_rolaccionfuncionalidad': 'Gestión de Permisos de Roles',
	'text_contenido_titulo_form_rolaccionfuncionalidad_ADD': 'Asignar permisos a roles',
	'text_matriz_ayuda_rolaccionfuncionalidad': 'Elija un rol y marque o desmarque una casilla para darle o quitarle el permiso. Solo se pueden marcar las acciones asignadas a cada funcionalidad. Los cambios se guardan al momento.',
	'text_matriz_sin_rol': 'Seleccione un rol para ver y modificar sus permisos.',
	'text_contenido_titulo_form_rolaccionfuncionalidad_EDIT': 'Formulario Modificación Permiso',
	'text_contenido_titulo_form_rolaccionfuncionalidad_DELETE': 'Formulario Eliminación Permiso',
	'text_contenido_titulo_form_rolaccionfuncionalidad_SHOWCURRENT': 'Formulario Detalle Permiso',
	'text_contenido_titulo_form_rolaccionfuncionalidad_SEARCH': 'Formulario Búsqueda Permiso',

	'RECORDSET_VACIO': 'No hay coincidencias para la búsqueda',
	'SQL_KO': 'Error en la base de datos al realizar la acción',

}
