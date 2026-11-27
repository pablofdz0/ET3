/**
 * Textos de la interfaz y mensajes de error en inglés.
 *
 * @file Textos_EN.js
 */

/**
 * Traducciones al inglés: clave (clase html o código de error) → texto.
 *
 * @type {Object<string, string>}
 */
var textos_EN = {

	'text_titulo_app': 'ET2 UI Interface',
	'text_titulo_menu': 'Menu Options',
	'text_titulo_pie': 'Footer',
	'label_seleccioncolumnas': 'Select columns',

	
	'true': 'Correct value',

	
	'EDIT': 'Edit',
	'DELETE': 'Delete',
	'SHOWCURRENT': 'View',

	'text_test_titulo': 'Test results',
	'text_test_total': 'Total',
	'text_test_correctas': 'Passed',
	'text_test_incorrectas': 'Failed',
	'text_test_sintraduccion': 'Untranslated',
	'text_test_sintraduccion_valor': 'untranslated',
	'text_test_ventana_bloqueada': 'The browser has blocked the results window. Allow pop-ups for this site.',
	'text_test_CORRECTO': 'PASSED',
	'text_test_INCORRECTO': 'FAILED',
	'text_test_col_entidad': 'Entity',
	'text_test_col_campo': 'Field',
	'text_test_col_NumDef': 'Test no.',
	'text_test_col_NumPrueba': 'Case no.',
	'text_test_col_descripcion': 'Description',
	'text_test_col_accion': 'Action',
	'text_test_col_valorprueba': 'Test value',
	'text_test_col_respuestaesperada': 'Expected result',
	'text_test_col_resultadoprueba': 'Obtained result',
	'text_test_col_pruebastatus': 'Status',
	'text_test_col_traduccionError': 'Message',
	'text_test_desc_min_size': 'Meets minimum size',
	'text_test_desc_max_size': 'Meets maximum size',
	'text_test_desc_format': 'Meets format',
	'text_test_desc_personalized': 'Meets specific validation',
	'text_test_desc_valid': 'Meets all validations',
	'text_test_desc_exist_file': 'Meets file selection rule',
	'text_test_desc_type_file': 'Meets file type',
	'text_test_desc_format_name_file': 'Meets file name format',
	'text_test_desc_max_size_file': 'Meets maximum file size',

	
	'text_menu_persona': 'Manage people',
	'text_menu_usuario': 'Manage users',
	'text_menu_rol': 'Manage roles',
	'text_menu_accion': 'Manage actions',
	'text_menu_funcionalidad': 'Manage functionalities',
	'text_menu_funcionalidad_accion': 'Manage functionality actions',
	'text_menu_rolaccionfuncionalidad': 'Manage role permissions',

	'text_titulo_page_persona': 'People Management',
	'text_contenido_titulo_form_persona_ADD': 'Add Person Form',
	'text_contenido_titulo_form_persona_EDIT': 'Edit Person Form',
	'text_contenido_titulo_form_persona_DELETE': 'Delete Person Form',
	'text_contenido_titulo_form_persona_SHOWCURRENT': 'Person Detail Form',
	'text_contenido_titulo_form_persona_SEARCH': 'Search Person Form',

	
	'dni': 'ID number',
	'nombre_persona': 'Name',
	'apellidos_persona': 'Surname',
	'fechaNacimiento_persona': 'Date of birth',
	'direccion_persona': 'Address',
	'telefono_persona': 'Phone',
	'email_persona': 'Email',
	'foto_persona': 'Photo',

	
	'label_dni': 'ID number',
	'label_nombre_persona': 'Name',
	'label_apellidos_persona': 'Surname',
	'label_fechaNacimiento_persona': 'Date of birth',
	'label_direccion_persona': 'Address',
	'label_telefono_persona': 'Phone',
	'label_email_persona': 'Email',
	'label_foto_persona': 'Photo',
	'label_nuevo_foto_persona': 'New photo',

	
	'dni_min_size_ko': 'The ID number is too short, it must have at least length 9.',
	'dni_max_size_ko': 'The ID number is too long, it must have at most length 9.',
	'dni_format_ko': 'The ID number has an invalid format, it must contain 8 digits followed by a capital letter (in search, only digits and capital letters).',
	'dni_personalized_ko': 'The ID number is not valid, the letter does not match the number.',

	
	'nombre_persona_min_size_ko': 'The name is too short, it must have at least length 2.',
	'nombre_persona_max_size_ko': 'The name is too long, it must have at most length 45.',
	'nombre_persona_format_ko': 'The name has an invalid format, it must contain only letters (with ñ and accents), dots, hyphens and spaces.',

	
	'apellidos_persona_min_size_ko': 'The surname is too short, it must have at least length 3.',
	'apellidos_persona_max_size_ko': 'The surname is too long, it must have at most length 100.',
	'apellidos_persona_format_ko': 'The surname has an invalid format, it must contain only letters (with ñ and accents), dots, hyphens and spaces.',

	
	'fechaNacimiento_persona_max_size_ko': 'The date of birth is too long, it must have at most length 10.',
	'fechaNacimiento_persona_format_ko': 'The date of birth has an invalid format, it must be dd/mm/yyyy (in search, only digits and /).',
	'fechaNacimiento_persona_personalized_ko': 'The date of birth is not valid, it must be an existing date not later than today (in search, if written in full, it must be an existing date).',

	
	'direccion_persona_min_size_ko': 'The address is too short, it must have at least length 10.',
	'direccion_persona_max_size_ko': 'The address is too long, it must have at most length 200.',
	'direccion_persona_format_ko': 'The address has an invalid format, it must contain only letters (with ñ and accents), digits, dots, hyphens, semicolons, spaces and /.',

	
	'telefono_persona_min_size_ko': 'The phone is too short, it must have at least length 9.',
	'telefono_persona_max_size_ko': 'The phone is too long, it must have at most length 9.',
	'telefono_persona_format_ko': 'The phone has an invalid format, it must contain only digits.',
	'telefono_persona_personalized_ko': 'The phone is not valid, it must start with 6, 7, 8 or 9.',

	
	'email_persona_min_size_ko': 'The email is too short, it must have at least length 6.',
	'email_persona_max_size_ko': 'The email is too long, it must have at most length 45.',
	'email_persona_format_ko': 'The email has an invalid format, it must be user@domain.ext (in search, only letters, digits, @, dots, hyphens and underscores).',

	
	'foto_persona_min_size_ko': 'The photo name is too short, it must have at least length 3.',
	'foto_persona_max_size_ko': 'The photo name is too long, it must have at most length 15.',
	'foto_persona_format_ko': 'The photo name has an invalid format, it must contain only letters and dots.',

	
	'nuevo_foto_persona_exist_file_ko': 'You must select a photo.',
	'nuevo_foto_persona_type_file_ko': 'The photo must be a jpg or jpeg file.',
	'nuevo_foto_persona_format_name_file_ko': 'The photo file name is not valid, it must contain only letters and dots and be between 3 and 15 characters long.',
	'nuevo_foto_persona_max_size_file_ko': 'The photo is too big, it must be at most 2 MB.',

	'text_titulo_page_usuario': 'Users Management',
	'text_contenido_titulo_form_usuario_ADD': 'Add User Form',
	'text_contenido_titulo_form_usuario_EDIT': 'Edit User Form',
	'text_contenido_titulo_form_usuario_DELETE': 'Delete User Form',
	'text_contenido_titulo_form_usuario_SHOWCURRENT': 'User Detail Form',
	'text_contenido_titulo_form_usuario_SEARCH': 'Search User Form',

	
	'usuario': 'User',
	'contrasena': 'Password',
	'id_rol': 'Role',

	
	'label_usuario': 'User',
	'label_contrasena': 'Password',
	'label_id_rol': 'Role',

	
	'usuario_min_size_ko': 'The user is too short, it must have at least length 5.',
	'usuario_max_size_ko': 'The user is too long, it must have at most length 45.',
	'usuario_format_ko': 'The user has an invalid format, it must contain only letters without ñ or accents.',

	
	'contrasena_min_size_ko': 'The password is too short, it must have at least length 8.',
	'contrasena_max_size_ko': 'The password is too long, it must have at most length 45.',
	'contrasena_format_ko': 'The password has an invalid format, it must contain only letters without ñ or accents.',

	
	'id_rol_min_size_ko': 'The role id is too short, it must have at least length 1.',
	'id_rol_max_size_ko': 'The role id is too long, it must have at most length 11.',
	'id_rol_format_ko': 'The role id has an invalid format, it must contain only digits.',

	'text_titulo_page_rol': 'Roles Management',
	'text_contenido_titulo_form_rol_ADD': 'Add Role Form',
	'text_contenido_titulo_form_rol_EDIT': 'Edit Role Form',
	'text_contenido_titulo_form_rol_DELETE': 'Delete Role Form',
	'text_contenido_titulo_form_rol_SHOWCURRENT': 'Role Detail Form',
	'text_contenido_titulo_form_rol_SEARCH': 'Search Role Form',

	
	'rol_name': 'Role name',
	'rol_description': 'Role description',

	
	'label_rol_name': 'Role name',
	'label_rol_description': 'Role description',

	
	'rol_name_min_size_ko': 'The role name is too short, it must have at least length 5.',
	'rol_name_max_size_ko': 'The role name is too long, it must have at most length 48.',
	'rol_name_format_ko': 'The role name has an invalid format, it must contain only letters.',
	'rol_description_min_size_ko': 'The role description is too short, it must have at least length 5.',
	'rol_description_max_size_ko': 'The role description is too long, it must have at most length 200.',
	'rol_description_format_ko': 'The role description has an invalid format, it must contain only letters (including ñ), spaces and punctuation marks.',

	'text_titulo_page_accion': 'Actions Management',
	'text_contenido_titulo_form_accion_ADD': 'Add Action Form',
	'text_contenido_titulo_form_accion_EDIT': 'Edit Action Form',
	'text_contenido_titulo_form_accion_DELETE': 'Delete Action Form',
	'text_contenido_titulo_form_accion_SHOWCURRENT': 'Action Detail Form',
	'text_contenido_titulo_form_accion_SEARCH': 'Search Action Form',

	
	'id_accion': 'Action',
	'nombre_accion': 'Action name',
	'descrip_accion': 'Action description',

	
	'label_id_accion': 'Action',
	'label_nombre_accion': 'Action name',
	'label_descrip_accion': 'Action description',

	
	'id_accion_min_size_ko': 'The action id is too short, it must have at least length 1.',
	'id_accion_max_size_ko': 'The action id is too long, it must have at most length 11.',
	'id_accion_format_ko': 'The action id has an invalid format, it must contain only digits.',
	'nombre_accion_min_size_ko': 'The action name is too short, it must have at least length 5.',
	'nombre_accion_max_size_ko': 'The action name is too long, it must have at most length 48.',
	'nombre_accion_format_ko': 'The action name has an invalid format, it must contain only letters (including ñ).',
	'descrip_accion_min_size_ko': 'The action description is too short, it must have at least length 5.',
	'descrip_accion_max_size_ko': 'The action description is too long, it must have at most length 200.',
	'descrip_accion_format_ko': 'The action description has an invalid format, it must contain only letters (including ñ), spaces and punctuation marks.',

	'text_titulo_page_funcionalidad': 'Functionalities Management',
	'text_contenido_titulo_form_funcionalidad_ADD': 'Add Functionality Form',
	'text_contenido_titulo_form_funcionalidad_EDIT': 'Edit Functionality Form',
	'text_contenido_titulo_form_funcionalidad_DELETE': 'Delete Functionality Form',
	'text_contenido_titulo_form_funcionalidad_SHOWCURRENT': 'Functionality Detail Form',
	'text_contenido_titulo_form_funcionalidad_SEARCH': 'Search Functionality Form',

	
	'id_funcionalidad': 'Functionality',
	'nombre_funcionalidad': 'Functionality name',
	'descrip_funcionalidad': 'Functionality description',

	
	'label_id_funcionalidad': 'Functionality',
	'label_nombre_funcionalidad': 'Functionality name',
	'label_descrip_funcionalidad': 'Functionality description',

	
	'id_funcionalidad_min_size_ko': 'The functionality id is too short, it must have at least length 1.',
	'id_funcionalidad_max_size_ko': 'The functionality id is too long, it must have at most length 11.',
	'id_funcionalidad_format_ko': 'The functionality id has an invalid format, it must contain only digits.',
	'nombre_funcionalidad_min_size_ko': 'The functionality name is too short, it must have at least length 5.',
	'nombre_funcionalidad_max_size_ko': 'The functionality name is too long, it must have at most length 48.',
	'nombre_funcionalidad_format_ko': 'The functionality name has an invalid format, it must contain only letters (including ñ).',
	'descrip_funcionalidad_min_size_ko': 'The functionality description is too short, it must have at least length 5.',
	'descrip_funcionalidad_max_size_ko': 'The functionality description is too long, it must have at most length 200.',
	'descrip_funcionalidad_format_ko': 'The functionality description has an invalid format, it must contain only letters (including ñ), spaces and punctuation marks.',

	'text_titulo_page_funcionalidad_accion': 'Functionality Actions Management',
	'text_contenido_titulo_form_funcionalidad_accion_ADD': 'Assign actions to functionalities',
	'text_matriz_ayuda_funcionalidad_accion': 'Check or uncheck a box to assign or remove the action from the functionality. Changes are saved immediately.',
	'text_matriz_esquina_funcionalidad_accion': 'Functionality / Action',
	'text_contenido_titulo_form_funcionalidad_accion_EDIT': 'Edit Functionality Action Form',
	'text_contenido_titulo_form_funcionalidad_accion_DELETE': 'Delete Functionality Action Form',
	'text_contenido_titulo_form_funcionalidad_accion_SHOWCURRENT': 'Functionality Action Detail Form',
	'text_contenido_titulo_form_funcionalidad_accion_SEARCH': 'Search Functionality Action Form',

	'text_titulo_page_rolaccionfuncionalidad': 'Role Permissions Management',
	'text_contenido_titulo_form_rolaccionfuncionalidad_ADD': 'Assign permissions to roles',
	'text_matriz_ayuda_rolaccionfuncionalidad': 'Choose a role and check or uncheck a box to grant or remove the permission. Only the actions assigned to each functionality can be checked. Changes are saved immediately.',
	'text_matriz_sin_rol': 'Select a role to view and modify its permissions.',
	'text_contenido_titulo_form_rolaccionfuncionalidad_EDIT': 'Edit Permission Form',
	'text_contenido_titulo_form_rolaccionfuncionalidad_DELETE': 'Delete Permission Form',
	'text_contenido_titulo_form_rolaccionfuncionalidad_SHOWCURRENT': 'Permission Detail Form',
	'text_contenido_titulo_form_rolaccionfuncionalidad_SEARCH': 'Search Permission Form',

	'RECORDSET_VACIO': 'No matches found for the search',
	'SQL_KO': 'Database error while performing the action',

}
