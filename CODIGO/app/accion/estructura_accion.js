/**
 * Estructura de la entidad accion.
 *
 * @file estructura_accion.js
 */

/**
 * Estructura de accion: atributos, campo html, información de bd y validaciones por acción.
 * No necesita clase propia: la gestiona EntidadGeneral.
 *
 * @type {Object}
 */
const estructura_accion = {

	entity: 'accion',

	attributes: {

		id_accion: {
			html: { tag: 'input', type: 'text', component_visible_size: 11 },
			db: { is_pk: true, is_autoincrement: true, type: 'int' },
			rules: {
				validations: {
					EDIT: {
						min_size: [1, 'id_accion_min_size_ko'],
						max_size: [11, 'id_accion_max_size_ko'],
						exp_reg: ['^[0-9]+$', 'id_accion_format_ko'],
					},
					SEARCH: {
						max_size: [11, 'id_accion_max_size_ko'],
						exp_reg: ['^[0-9]*$', 'id_accion_format_ko'],
					},
				},
			},
		},

		nombre_accion: {
			html: { tag: 'input', type: 'text', component_visible_size: 48 },
			db: { type: 'string' },
			rules: {
				validations: {
					ADD: {
						min_size: [5, 'nombre_accion_min_size_ko'],
						max_size: [48, 'nombre_accion_max_size_ko'],
						exp_reg: ['^[A-Za-zñÑ]+$', 'nombre_accion_format_ko'],
					},
					EDIT: {
						min_size: [5, 'nombre_accion_min_size_ko'],
						max_size: [48, 'nombre_accion_max_size_ko'],
						exp_reg: ['^[A-Za-zñÑ]+$', 'nombre_accion_format_ko'],
					},
					SEARCH: {
						max_size: [48, 'nombre_accion_max_size_ko'],
						exp_reg: ['^[A-Za-zñÑ]*$', 'nombre_accion_format_ko'],
					},
				},
			},
		},

		descrip_accion: {
			html: { tag: 'textarea', rows: 5, columns: 33 },
			db: { type: 'string' },
			rules: {
				validations: {
					ADD: {
						min_size: [5, 'descrip_accion_min_size_ko'],
						max_size: [200, 'descrip_accion_max_size_ko'],
						exp_reg: ['^[A-Za-zñÑ .,;:¿?¡!()-]+$', 'descrip_accion_format_ko'],
					},
					EDIT: {
						min_size: [5, 'descrip_accion_min_size_ko'],
						max_size: [200, 'descrip_accion_max_size_ko'],
						exp_reg: ['^[A-Za-zñÑ .,;:¿?¡!()-]+$', 'descrip_accion_format_ko'],
					},
					SEARCH: {
						max_size: [200, 'descrip_accion_max_size_ko'],
						exp_reg: ['^[A-Za-zñÑ .,;:¿?¡!()-]*$', 'descrip_accion_format_ko'],
					},
				},
			},
		},

	},

};
