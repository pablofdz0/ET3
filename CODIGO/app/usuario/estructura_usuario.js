/**
 * Estructura de la entidad usuario.
 *
 * @file estructura_usuario.js
 */

/**
 * Estructura de usuario: atributos, campo html, información de bd y validaciones por acción.
 * La validación personalizada del DNI está en app/usuario/usuario_class.js.
 *
 * @type {Object}
 */
const estructura_usuario = {

	entity: 'usuario',

	attributes: {

		dni: {
			html: { tag: 'input', type: 'text', component_visible_size: 9 },
			db: { is_pk: true, type: 'string' },
			rules: {
				validations: {
					ADD: {
						min_size: [9, 'dni_min_size_ko'],
						max_size: [9, 'dni_max_size_ko'],
						exp_reg: ['^[0-9]{8}[A-Z]$', 'dni_format_ko'],
						personalized: [true, 'dni_personalized_ko'],
					},
					EDIT: {
						min_size: [9, 'dni_min_size_ko'],
						max_size: [9, 'dni_max_size_ko'],
						exp_reg: ['^[0-9]{8}[A-Z]$', 'dni_format_ko'],
						personalized: [true, 'dni_personalized_ko'],
					},
					SEARCH: {
						max_size: [9, 'dni_max_size_ko'],
						exp_reg: ['^[0-9A-Z]*$', 'dni_format_ko'],
					},
				},
			},
		},

		usuario: {
			html: { tag: 'input', type: 'text', component_visible_size: 45 },
			db: { type: 'string' },
			rules: {
				validations: {
					ADD: {
						min_size: [5, 'usuario_min_size_ko'],
						max_size: [45, 'usuario_max_size_ko'],
						exp_reg: ['^[A-Za-z]+$', 'usuario_format_ko'],
					},
					EDIT: {
						min_size: [5, 'usuario_min_size_ko'],
						max_size: [45, 'usuario_max_size_ko'],
						exp_reg: ['^[A-Za-z]+$', 'usuario_format_ko'],
					},
					SEARCH: {
						max_size: [45, 'usuario_max_size_ko'],
						exp_reg: ['^[A-Za-z]*$', 'usuario_format_ko'],
					},
				},
			},
		},

		contrasena: {
			html: { tag: 'input', type: 'password', component_visible_size: 45 },
			db: { type: 'string' },
			rules: {
				validations: {
					ADD: {
						min_size: [8, 'contrasena_min_size_ko'],
						max_size: [45, 'contrasena_max_size_ko'],
						exp_reg: ['^[A-Za-z]+$', 'contrasena_format_ko'],
					},
					EDIT: {
						min_size: [8, 'contrasena_min_size_ko'],
						max_size: [45, 'contrasena_max_size_ko'],
						exp_reg: ['^[A-Za-z]+$', 'contrasena_format_ko'],
					},
				},
			},
		},

		id_rol: {
			html: { tag: 'input', type: 'text', component_visible_size: 11 },
			db: { type: 'int' },
			rules: {
				validations: {
					ADD: {
						min_size: [1, 'id_rol_min_size_ko'],
						max_size: [11, 'id_rol_max_size_ko'],
						exp_reg: ['^[0-9]+$', 'id_rol_format_ko'],
					},
					EDIT: {
						min_size: [1, 'id_rol_min_size_ko'],
						max_size: [11, 'id_rol_max_size_ko'],
						exp_reg: ['^[0-9]+$', 'id_rol_format_ko'],
					},
					SEARCH: {
						max_size: [11, 'id_rol_max_size_ko'],
						exp_reg: ['^[0-9]*$', 'id_rol_format_ko'],
					},
				},
			},
		},

	},

};
