/**
 * Estructura de la entidad persona.
 *
 * @file estructura_persona.js
 */

/**
 * Estructura de persona: atributos, campo html, información de bd y validaciones por acción.
 * Las validaciones personalizadas están en app/persona/persona_class.js (specialized_test_ATRIBUTO).
 *
 * @type {Object}
 */
const estructura_persona = {

	entity: 'persona',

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

		nombre_persona: {
			html: { tag: 'input', type: 'text', component_visible_size: 45 },
			db: { type: 'string' },
			rules: {
				validations: {
					ADD: {
						min_size: [2, 'nombre_persona_min_size_ko'],
						max_size: [45, 'nombre_persona_max_size_ko'],
						exp_reg: ['^[A-Za-zñÑáéíóúÁÉÍÓÚüÜ .-]+$', 'nombre_persona_format_ko'],
					},
					EDIT: {
						min_size: [2, 'nombre_persona_min_size_ko'],
						max_size: [45, 'nombre_persona_max_size_ko'],
						exp_reg: ['^[A-Za-zñÑáéíóúÁÉÍÓÚüÜ .-]+$', 'nombre_persona_format_ko'],
					},
					SEARCH: {
						max_size: [45, 'nombre_persona_max_size_ko'],
						exp_reg: ['^[A-Za-zñÑáéíóúÁÉÍÓÚüÜ .-]*$', 'nombre_persona_format_ko'],
					},
				},
			},
		},

		apellidos_persona: {
			html: { tag: 'input', type: 'text', component_visible_size: 60 },
			db: { type: 'string' },
			rules: {
				validations: {
					ADD: {
						min_size: [3, 'apellidos_persona_min_size_ko'],
						max_size: [100, 'apellidos_persona_max_size_ko'],
						exp_reg: ['^[A-Za-zñÑáéíóúÁÉÍÓÚüÜ .-]+$', 'apellidos_persona_format_ko'],
					},
					EDIT: {
						min_size: [3, 'apellidos_persona_min_size_ko'],
						max_size: [100, 'apellidos_persona_max_size_ko'],
						exp_reg: ['^[A-Za-zñÑáéíóúÁÉÍÓÚüÜ .-]+$', 'apellidos_persona_format_ko'],
					},
					SEARCH: {
						max_size: [100, 'apellidos_persona_max_size_ko'],
						exp_reg: ['^[A-Za-zñÑáéíóúÁÉÍÓÚüÜ .-]*$', 'apellidos_persona_format_ko'],
					},
				},
			},
		},

		fechaNacimiento_persona: {
			html: { tag: 'input', type: 'text', component_visible_size: 10 },
			db: { type: 'date' },
			rules: {
				validations: {
					ADD: {
						exp_reg: ['^[0-9]{2}/[0-9]{2}/[0-9]{4}$', 'fechaNacimiento_persona_format_ko'],
						personalized: [true, 'fechaNacimiento_persona_personalized_ko'],
					},
					EDIT: {
						exp_reg: ['^[0-9]{2}/[0-9]{2}/[0-9]{4}$', 'fechaNacimiento_persona_format_ko'],
						personalized: [true, 'fechaNacimiento_persona_personalized_ko'],
					},
					SEARCH: {
						max_size: [10, 'fechaNacimiento_persona_max_size_ko'],
						exp_reg: ['^[0-9/]*$', 'fechaNacimiento_persona_format_ko'],
						personalized: [true, 'fechaNacimiento_persona_personalized_ko'],
					},
				},
			},
		},

		direccion_persona: {
			html: { tag: 'textarea', rows: 5, columns: 33 },
			db: { type: 'string' },
			rules: {
				validations: {
					ADD: {
						min_size: [10, 'direccion_persona_min_size_ko'],
						max_size: [200, 'direccion_persona_max_size_ko'],
						exp_reg: ['^[A-Za-z0-9ñÑáéíóúÁÉÍÓÚüÜ .;/-]+$', 'direccion_persona_format_ko'],
					},
					EDIT: {
						min_size: [10, 'direccion_persona_min_size_ko'],
						max_size: [200, 'direccion_persona_max_size_ko'],
						exp_reg: ['^[A-Za-z0-9ñÑáéíóúÁÉÍÓÚüÜ .;/-]+$', 'direccion_persona_format_ko'],
					},
					SEARCH: {
						max_size: [200, 'direccion_persona_max_size_ko'],
						exp_reg: ['^[A-Za-z0-9ñÑáéíóúÁÉÍÓÚüÜ .;/-]*$', 'direccion_persona_format_ko'],
					},
				},
			},
		},

		telefono_persona: {
			html: { tag: 'input', type: 'tel', component_visible_size: 9 },
			db: { type: 'string' },
			rules: {
				validations: {
					ADD: {
						min_size: [9, 'telefono_persona_min_size_ko'],
						max_size: [9, 'telefono_persona_max_size_ko'],
						exp_reg: ['^[0-9]+$', 'telefono_persona_format_ko'],
						personalized: [true, 'telefono_persona_personalized_ko'],
					},
					EDIT: {
						min_size: [9, 'telefono_persona_min_size_ko'],
						max_size: [9, 'telefono_persona_max_size_ko'],
						exp_reg: ['^[0-9]+$', 'telefono_persona_format_ko'],
						personalized: [true, 'telefono_persona_personalized_ko'],
					},
					SEARCH: {
						max_size: [9, 'telefono_persona_max_size_ko'],
						exp_reg: ['^[0-9]*$', 'telefono_persona_format_ko'],
					},
				},
			},
		},

		email_persona: {
			html: { tag: 'input', type: 'email', component_visible_size: 45 },
			db: { type: 'string' },
			rules: {
				validations: {
					ADD: {
						min_size: [6, 'email_persona_min_size_ko'],
						max_size: [45, 'email_persona_max_size_ko'],
						exp_reg: ['^[A-Za-z0-9._-]+@[A-Za-z0-9.-]+\\.[A-Za-z]{2,}$', 'email_persona_format_ko'],
					},
					EDIT: {
						min_size: [6, 'email_persona_min_size_ko'],
						max_size: [45, 'email_persona_max_size_ko'],
						exp_reg: ['^[A-Za-z0-9._-]+@[A-Za-z0-9.-]+\\.[A-Za-z]{2,}$', 'email_persona_format_ko'],
					},
					SEARCH: {
						max_size: [45, 'email_persona_max_size_ko'],
						exp_reg: ['^[A-Za-z0-9@._-]*$', 'email_persona_format_ko'],
					},
				},
			},
		},

		foto_persona: {
			html: { tag: 'input', type: 'text', component_visible_size: 15 },
			db: { type: 'string', is_null: { ADD: true } },
			rules: {
				validations: {
					SEARCH: {
						max_size: [15, 'foto_persona_max_size_ko'],
						exp_reg: ['^[A-Za-z.]*$', 'foto_persona_format_ko'],
					},
				},
			},
		},

		nuevo_foto_persona: {
			html: { tag: 'input', type: 'file' },
			db: { type: 'string', is_null: { EDIT: true } },
			rules: {
				validations: {
					ADD: {
						exist_file: [true, 'nuevo_foto_persona_exist_file_ko'],
						type_file: [{ max_size_file: 2097152 }, { type_file: 'image/jpeg' }, { format_name_file: '^[A-Za-z.]{3,15}$' }, 'nuevo_foto_persona_type_file_ko'],
						format_name_file: [{ max_size_file: 2097152 }, { type_file: 'image/jpeg' }, { format_name_file: '^[A-Za-z.]{3,15}$' }, 'nuevo_foto_persona_format_name_file_ko'],
						max_size_file: [{ max_size_file: 2097152 }, { type_file: 'image/jpeg' }, { format_name_file: '^[A-Za-z.]{3,15}$' }, 'nuevo_foto_persona_max_size_file_ko'],
					},
					EDIT: {
						type_file: [{ max_size_file: 2097152 }, { type_file: 'image/jpeg' }, { format_name_file: '^[A-Za-z.]{3,15}$' }, 'nuevo_foto_persona_type_file_ko'],
						format_name_file: [{ max_size_file: 2097152 }, { type_file: 'image/jpeg' }, { format_name_file: '^[A-Za-z.]{3,15}$' }, 'nuevo_foto_persona_format_name_file_ko'],
						max_size_file: [{ max_size_file: 2097152 }, { type_file: 'image/jpeg' }, { format_name_file: '^[A-Za-z.]{3,15}$' }, 'nuevo_foto_persona_max_size_file_ko'],
					},
				},
			},
		},

	},

};
