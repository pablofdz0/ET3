/**
 * Estructura de la entidad funcionalidad.
 *
 * @file estructura_funcionalidad.js
 */

/**
 * Estructura de funcionalidad: atributos, campo html, información de bd y validaciones por acción.
 * No necesita clase propia: la gestiona EntidadGeneral.
 *
 * @type {Object}
 */
const estructura_funcionalidad = {

	entity: 'funcionalidad',

	attributes: {

		id_funcionalidad: {
			html: { tag: 'input', type: 'text', component_visible_size: 11 },
			db: { is_pk: true, is_autoincrement: true, type: 'int' },
			rules: {
				validations: {
					EDIT: {
						min_size: [1, 'id_funcionalidad_min_size_ko'],
						max_size: [11, 'id_funcionalidad_max_size_ko'],
						exp_reg: ['^[0-9]+$', 'id_funcionalidad_format_ko'],
					},
					SEARCH: {
						max_size: [11, 'id_funcionalidad_max_size_ko'],
						exp_reg: ['^[0-9]*$', 'id_funcionalidad_format_ko'],
					},
				},
			},
		},

		nombre_funcionalidad: {
			html: { tag: 'input', type: 'text', component_visible_size: 48 },
			db: { type: 'string' },
			rules: {
				validations: {
					ADD: {
						min_size: [5, 'nombre_funcionalidad_min_size_ko'],
						max_size: [48, 'nombre_funcionalidad_max_size_ko'],
						exp_reg: ['^[A-Za-zñÑ]+$', 'nombre_funcionalidad_format_ko'],
					},
					EDIT: {
						min_size: [5, 'nombre_funcionalidad_min_size_ko'],
						max_size: [48, 'nombre_funcionalidad_max_size_ko'],
						exp_reg: ['^[A-Za-zñÑ]+$', 'nombre_funcionalidad_format_ko'],
					},
					SEARCH: {
						max_size: [48, 'nombre_funcionalidad_max_size_ko'],
						exp_reg: ['^[A-Za-zñÑ]*$', 'nombre_funcionalidad_format_ko'],
					},
				},
			},
		},

		descrip_funcionalidad: {
			html: { tag: 'textarea', rows: 5, columns: 33 },
			db: { type: 'string' },
			rules: {
				validations: {
					ADD: {
						min_size: [5, 'descrip_funcionalidad_min_size_ko'],
						max_size: [200, 'descrip_funcionalidad_max_size_ko'],
						exp_reg: ['^[A-Za-zñÑ .,;:¿?¡!()-]+$', 'descrip_funcionalidad_format_ko'],
					},
					EDIT: {
						min_size: [5, 'descrip_funcionalidad_min_size_ko'],
						max_size: [200, 'descrip_funcionalidad_max_size_ko'],
						exp_reg: ['^[A-Za-zñÑ .,;:¿?¡!()-]+$', 'descrip_funcionalidad_format_ko'],
					},
					SEARCH: {
						max_size: [200, 'descrip_funcionalidad_max_size_ko'],
						exp_reg: ['^[A-Za-zñÑ .,;:¿?¡!()-]*$', 'descrip_funcionalidad_format_ko'],
					},
				},
			},
		},

	},

};
