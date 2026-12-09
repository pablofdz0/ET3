/**
 * Estructura de la entidad funcionalidad_accion.
 *
 * @file estructura_funcionalidad_accion.js
 */

/**
 * Estructura de funcionalidad_accion: relación entre funcionalidad y acción (qué acciones tiene cada funcionalidad).
 * Todos sus atributos forman la clave primaria y son claves foráneas. La vista personalizada
 * (matriz de checkboxes) está en app/funcionalidad_accion/funcionalidad_accion_class.js; sin esa clase la gestionaría EntidadGeneral.
 *
 * @type {Object}
 */
const estructura_funcionalidad_accion = {

	entity: 'funcionalidad_accion',

	attributes: {

		id_funcionalidad: {
			html: { tag: 'input', type: 'text', component_visible_size: 11 },
			db: { is_pk: true, type: 'int' },
			rules: {
				validations: {
					ADD: {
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

		id_accion: {
			html: { tag: 'input', type: 'text', component_visible_size: 11 },
			db: { is_pk: true, type: 'int' },
			rules: {
				validations: {
					ADD: {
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

	},

};
