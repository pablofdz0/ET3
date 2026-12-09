/**
 * Estructura de la entidad rol.
 *
 * @file estructura_rol.js
 */

/**
 * Estructura de rol: atributos, campo html, información de bd y validaciones por acción.
 * No necesita clase propia: la gestiona EntidadGeneral.
 *
 * @type {Object}
 */
const estructura_rol = {

	entity: 'rol',

	attributes: {

		id_rol: {
			html: { tag: 'input', type: 'text', component_visible_size: 11 },
			db: { is_pk: true, is_autoincrement: true, type: 'int' },
			rules: {
				validations: {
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

		rol_name: {
			html: { tag: 'input', type: 'text', component_visible_size: 48 },
			db: { type: 'string' },
			rules: {
				validations: {
					ADD: {
						min_size: [5, 'rol_name_min_size_ko'],
						max_size: [48, 'rol_name_max_size_ko'],
						exp_reg: ['^[A-Za-z]+$', 'rol_name_format_ko'],
					},
					EDIT: {
						min_size: [5, 'rol_name_min_size_ko'],
						max_size: [48, 'rol_name_max_size_ko'],
						exp_reg: ['^[A-Za-z]+$', 'rol_name_format_ko'],
					},
					SEARCH: {
						max_size: [48, 'rol_name_max_size_ko'],
						exp_reg: ['^[A-Za-z]*$', 'rol_name_format_ko'],
					},
				},
			},
		},

		rol_description: {
			html: { tag: 'textarea', rows: 5, columns: 33 },
			db: { type: 'string' },
			rules: {
				validations: {
					ADD: {
						min_size: [5, 'rol_description_min_size_ko'],
						max_size: [200, 'rol_description_max_size_ko'],
						exp_reg: ['^[A-Za-zñÑ .,;:¿?¡!()-]+$', 'rol_description_format_ko'],
					},
					EDIT: {
						min_size: [5, 'rol_description_min_size_ko'],
						max_size: [200, 'rol_description_max_size_ko'],
						exp_reg: ['^[A-Za-zñÑ .,;:¿?¡!()-]+$', 'rol_description_format_ko'],
					},
					SEARCH: {
						max_size: [200, 'rol_description_max_size_ko'],
						exp_reg: ['^[A-Za-zñÑ .,;:¿?¡!()-]*$', 'rol_description_format_ko'],
					},
				},
			},
		},

	},

};
