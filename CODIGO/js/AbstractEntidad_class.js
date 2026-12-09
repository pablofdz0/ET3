/**
 * Clase abstracta con la gestión de cualquier entidad a partir de su estructura.
 *
 * @file AbstractEntidad_class.js
 */

/**
 * Gestión completa de una entidad a partir de su estructura de datos:
 * tabla de datos, formularios de cada acción (ADD, EDIT, DELETE, SHOWCURRENT, SEARCH),
 * validaciones de campo y de submit, y peticiones al back.
 *
 * Es abstracta: no se instancia directamente. Se usa a través de EntidadGeneral o de
 * la clase propia de una entidad (en app/), que puede añadir:
 * - specialized_test_ATRIBUTO(valor, accion, ficheros): validaciones personalizadas
 *   (regla personalized de la estructura);
 * - ajustarFormulario(accion, tupla): cambios en el formulario después de crearlo;
 * - mostrarValorTabla(atributo, valor): formato de un valor en la tabla.
 *
 * @class
 * @abstract
 */
class AbstractEntidad {

	/**
	 * Inicializa la entidad con su estructura.
	 *
	 * @param {Object} estructura Estructura de la entidad (entity y attributes).
	 * @param {Idioma} idioma Gestor de idiomas de la aplicación.
	 * @throws {TypeError} Si se intenta instanciar AbstractEntidad directamente o la estructura no es válida.
	 */
	constructor(estructura, idioma) {
		if (new.target === AbstractEntidad) {
			throw new TypeError('AbstractEntidad es abstracta: usa EntidadGeneral o una clase de entidad');
		}
		if (!estructura || !estructura.entity || !estructura.attributes) {
			throw new TypeError('La estructura de la entidad no es válida (faltan entity o attributes)');
		}
		/**
		 * Estructura de la entidad.
		 *
		 * @type {Object}
		 */
		this.estructura = estructura;
		/**
		 * Nombre de la entidad (también en el back).
		 *
		 * @type {string}
		 */
		this.nombreentidad = estructura.entity;
		/**
		 * Nombres de los atributos en el orden de la estructura.
		 *
		 * @type {string[]}
		 */
		this.atributos = Object.keys(estructura.attributes);
		/**
		 * Gestor de idiomas.
		 *
		 * @type {Idioma}
		 */
		this.idioma = idioma;
		/**
		 * Manipulación del DOM.
		 *
		 * @type {Dom}
		 */
		this.dom = new Dom();
		/**
		 * Validaciones generales.
		 *
		 * @type {Validaciones}
		 */
		this.validaciones = new Validaciones();
		/**
		 * Acceso al back.
		 *
		 * @type {ExternalAccess}
		 */
		this.access_functions = new ExternalAccess();
		/**
		 * Columnas de la tabla de datos.
		 *
		 * @type {string[]}
		 */
		this.columnas = [];
		/**
		 * Columnas visibles; null hasta crear la primera tabla.
		 *
		 * @type {(string[]|null)}
		 */
		this.columnasVisibles = null;
		/**
		 * Atributos del formulario abierto.
		 *
		 * @type {string[]}
		 */
		this.atributosForm = [];
		/**
		 * Acción del formulario abierto.
		 *
		 * @type {(string|null)}
		 */
		this.accionActual = null;
	}

	// ------------------------------------------------------------------ inicio

	/**
	 * Muestra la zona de gestión de la entidad y carga sus datos con un SEARCH vacío.
	 *
	 * @returns {Promise<void>}
	 */
	async iniciar() {
		const titulo = document.getElementById('text_title_page');
		titulo.dataset.texto = 'entidad_' + this.nombreentidad;
		this.dom.ocultar('Div_IU_form');
		this.dom.mostrar('IU_manage_entity');
		this.idioma.aplicar();
		await this.SEARCH(false);
	}

	// ------------------------------------------------------------------ información de la estructura

	/**
	 * Devuelve la definición de un atributo en la estructura.
	 *
	 * @param {string} atributo Nombre del atributo.
	 * @returns {Object} Definición del atributo.
	 */
	def(atributo) {
		return this.estructura.attributes[atributo];
	}

	/**
	 * Indica si un atributo es clave primaria (db.is_pk).
	 *
	 * @param {string} atributo Nombre del atributo.
	 * @returns {boolean} true si es clave primaria.
	 */
	esPK(atributo) {
		return Boolean((this.def(atributo).db || {}).is_pk);
	}

	/**
	 * Indica si un atributo es autoincremental (db.is_autoincrement).
	 *
	 * @param {string} atributo Nombre del atributo.
	 * @returns {boolean} true si es autoincremental.
	 */
	esAutoincremental(atributo) {
		return Boolean((this.def(atributo).db || {}).is_autoincrement);
	}

	/**
	 * Indica si un atributo puede ir vacío en una acción.
	 * En SEARCH un campo vacío significa "sin filtro", así que siempre puede ir vacío.
	 * En el resto de acciones depende de db.is_null[accion].
	 *
	 * @param {string} atributo Nombre del atributo.
	 * @param {string} accion Acción.
	 * @returns {boolean} true si puede ir vacío.
	 */
	permiteNulo(atributo, accion) {
		if (accion === 'SEARCH') {
			return true;
		}
		const isnull = (this.def(atributo).db || {}).is_null || {};
		return Boolean(isnull[accion]);
	}

	/**
	 * Devuelve los atributos que aparecen en el formulario de una acción:
	 * - ADD: todos menos los autoincrementales;
	 * - SEARCH, DELETE y SHOWCURRENT: todos menos los de fichero;
	 * - EDIT: todos.
	 *
	 * @param {string} accion Acción.
	 * @returns {string[]} Atributos del formulario.
	 */
	atributosFormulario(accion) {
		return this.atributos.filter((atributo) => {
			if (accion === 'ADD') {
				return !this.esAutoincremental(atributo);
			}
			if (['SEARCH', 'DELETE', 'SHOWCURRENT'].includes(accion)) {
				return !this.dom.esFichero(this.def(atributo));
			}
			return true;
		});
	}

	/**
	 * Devuelve las reglas de validación de un atributo para una acción.
	 *
	 * @param {string} atributo Nombre del atributo.
	 * @param {string} accion Acción.
	 * @returns {(Object|null)} Reglas (regla → [parámetro, código]) o null si no hay.
	 */
	reglas(atributo, accion) {
		const rules = this.def(atributo).rules || {};
		const validations = rules.validations || {};
		return validations[accion] || null;
	}

	// ------------------------------------------------------------------ formularios

	/**
	 * Crea y muestra el formulario de una acción a partir de la estructura.
	 *
	 * - ADD: campos vacíos con sus valores por defecto.
	 * - EDIT: rellenado con la tupla; clave primaria y autoincrementales en solo lectura.
	 * - DELETE: rellenado con la tupla, todo en solo lectura, con botón de borrar.
	 * - SHOWCURRENT: rellenado con la tupla, todo en solo lectura, sin botón.
	 * - SEARCH: campos vacíos.
	 *
	 * En ADD, EDIT y SEARCH cada campo con reglas para esa acción se valida al salir de él
	 * y todo el formulario se valida en el submit.
	 *
	 * @param {string} accion Acción (ADD, EDIT, DELETE, SHOWCURRENT, SEARCH).
	 * @param {(Object|null)} [tupla=null] Datos de la tupla para EDIT, DELETE y SHOWCURRENT.
	 * @returns {HTMLFormElement} Formulario creado.
	 */
	CreateForm(accion, tupla = null) {
		this.accionActual = accion;
		this.atributosForm = this.atributosFormulario(accion);
		this.colocarTituloFormulario(accion);

		const form = this.dom.crearFormulario('contenedor_IU_form', accion);
		const validable = ['ADD', 'EDIT', 'SEARCH'].includes(accion);

		for (const atributo of this.atributosForm) {
			const def = this.def(atributo);
			this.dom.crearCampo(form, atributo, def, accion);

			if (tupla) {
				this.dom.setValor(atributo, def, this.valorTupla(tupla, atributo));
			}
			if (accion === 'DELETE' || accion === 'SHOWCURRENT') {
				this.dom.bloquearCampo(atributo, def);
			}
			if (accion === 'EDIT' && (this.esPK(atributo) || this.esAutoincremental(atributo))) {
				this.dom.bloquearCampo(atributo, def);
			}
			if (validable && this.reglas(atributo, accion)) {
				this.dom.colocarValidacion(atributo, def, () => this.validar_campo(atributo, accion));
			}
		}

		if (accion !== 'SHOWCURRENT') {
			this.dom.colocarBoton(form, accion);
			form.addEventListener('submit', (evento) => {
				evento.preventDefault();
				if (!validable || this.validar_submit(accion) === true) {
					this.ejecutarAccion(accion);
				}
			});
		}

		this.ajustarFormulario(accion, tupla);
		this.dom.mostrar('Div_IU_form');
		this.idioma.aplicar();
		return form;
	}

	/**
	 * Coloca el título del formulario: nombre de la entidad y acción, ambos traducibles.
	 *
	 * @param {string} accion Acción del formulario.
	 * @returns {void}
	 */
	colocarTituloFormulario(accion) {
		const titulo = document.getElementById('class_contenido_titulo_form');
		titulo.innerHTML = '';
		titulo.append(
			this.dom.crearElemento('span', {}, 'entidad_' + this.nombreentidad),
			document.createTextNode(' - '),
			this.dom.crearElemento('span', {}, 'accion_' + accion)
		);
	}

	/**
	 * Obtiene el valor de un atributo en una tupla del back. Si el back devuelve un objeto
	 * (por ejemplo, una clave foránea con sus datos), se usa la propiedad con el nombre del
	 * atributo o, si no existe, su primer valor.
	 *
	 * @param {Object} tupla Tupla del back.
	 * @param {string} atributo Nombre del atributo.
	 * @returns {*} Valor del atributo.
	 */
	valorTupla(tupla, atributo) {
		const valor = tupla[atributo];
		if (valor !== null && typeof valor === 'object' && !Array.isArray(valor)) {
			return (atributo in valor) ? valor[atributo] : Object.values(valor)[0];
		}
		return valor;
	}

	/**
	 * Punto de extensión: la clase de una entidad lo sobrescribe para cambiar el formulario
	 * después de crearlo (ocultar un campo, añadir un enlace, convertir un formato...).
	 * Por defecto no hace nada.
	 *
	 * @param {string} accion Acción del formulario.
	 * @param {(Object|null)} tupla Tupla con la que se rellenó el formulario.
	 * @returns {void}
	 */
	ajustarFormulario(accion, tupla) {
	}

	// ------------------------------------------------------------------ validaciones

	/**
	 * Valida el campo de un atributo para una acción con las reglas de su estructura
	 * (rules.validations[accion]), en el orden en que están escritas.
	 *
	 * - Si el campo está vacío y puede ir vacío en esa acción (permiteNulo), es correcto.
	 * - Las reglas generales se ejecutan con Validaciones. Las de fichero, salvo exist_file,
	 *   solo se comprueban si hay algún fichero seleccionado.
	 * - La regla personalized llama a specialized_test_ATRIBUTO(valor, accion, ficheros) de la
	 *   clase de la entidad.
	 *
	 * Muestra el error del primer fallo o marca el campo como correcto.
	 *
	 * @param {string} atributo Nombre del atributo.
	 * @param {string} accion Acción.
	 * @returns {(boolean|string)} true si es correcto o el código de error.
	 */
	validar_campo(atributo, accion) {
		const def = this.def(atributo);
		const reglas = this.reglas(atributo, accion);
		const valor = this.dom.getValor(atributo, def);
		const ficheros = this.dom.getFicheros(atributo, def);
		const vacio = this.dom.esFichero(def) ? ficheros.length === 0 : valor === '';

		if (!reglas || (vacio && this.permiteNulo(atributo, accion))) {
			this.dom.mostrarExitoCampo(atributo);
			return true;
		}

		for (const regla in reglas) {
			const { parametro, codigo } = this.validaciones.leerRegla(regla, reglas[regla]);
			let correcto;
			if (regla === 'personalized') {
				correcto = this.validacionPersonalizada(atributo, valor, accion, ficheros);
			}
			else if (this.validaciones.esReglaFichero(regla) && regla !== 'exist_file' && ficheros.length === 0) {
				correcto = true;
			}
			else {
				correcto = this.validaciones.ejecutar(regla, parametro, valor, ficheros);
			}
			if (!correcto) {
				this.dom.mostrarErrorCampo(atributo, codigo);
				this.idioma.aplicar(document.getElementById('div_' + atributo));
				return codigo;
			}
		}

		this.dom.mostrarExitoCampo(atributo);
		return true;
	}

	/**
	 * Ejecuta la validación personalizada de un atributo: el método specialized_test_ATRIBUTO
	 * de la clase de la entidad. Si no existe, avisa por consola y lo da por correcto.
	 *
	 * @param {string} atributo Nombre del atributo.
	 * @param {string} valor Valor del campo.
	 * @param {string} accion Acción.
	 * @param {File[]} ficheros Ficheros seleccionados.
	 * @returns {boolean} Resultado de la validación personalizada.
	 */
	validacionPersonalizada(atributo, valor, accion, ficheros) {
		const metodo = 'specialized_test_' + atributo;
		if (typeof this[metodo] !== 'function') {
			console.warn('La entidad ' + this.nombreentidad + ' no tiene el método ' + metodo);
			return true;
		}
		return Boolean(this[metodo](valor, accion, ficheros));
	}

	/**
	 * Validación de submit de una acción: valida todos los campos del formulario que tienen
	 * reglas para esa acción.
	 *
	 * @param {string} accion Acción.
	 * @returns {(boolean|Object<string, string>)} true si todo es correcto; si no, objeto atributo → código de error.
	 */
	validar_submit(accion) {
		const errores = {};
		for (const atributo of this.atributosForm) {
			if (!this.reglas(atributo, accion)) {
				continue;
			}
			const resultado = this.validar_campo(atributo, accion);
			if (resultado !== true) {
				errores[atributo] = resultado;
			}
		}
		return Object.keys(errores).length === 0 ? true : errores;
	}

	// ------------------------------------------------------------------ peticiones al back

	/**
	 * Construye los datos a enviar al back con los campos del formulario abierto.
	 * Los campos de varios valores se envían unidos por comas. En los campos de fichero se
	 * envían los ficheros elegidos (o un fichero vacío si no hay, como hace un formulario html).
	 *
	 * @returns {FormData} Datos del formulario.
	 */
	construirDatos() {
		const datos = new FormData();
		for (const atributo of this.atributosForm) {
			const def = this.def(atributo);
			if (this.dom.esFichero(def)) {
				const ficheros = this.dom.getFicheros(atributo, def);
				if (ficheros.length === 0) {
					datos.append(atributo, new File([], ''));
				}
				for (const fichero of ficheros) {
					datos.append(ficheros.length > 1 ? atributo + '[]' : atributo, fichero);
				}
			}
			else {
				datos.append(atributo, this.dom.getValor(atributo, def));
			}
		}
		return datos;
	}

	/**
	 * Ejecuta en el back la acción del formulario enviado.
	 *
	 * @param {string} accion Acción (ADD, EDIT, DELETE, SEARCH).
	 * @returns {Promise<void>}
	 */
	async ejecutarAccion(accion) {
		if (accion === 'SEARCH') {
			await this.SEARCH(true);
		}
		else if (['ADD', 'EDIT', 'DELETE'].includes(accion)) {
			await this[accion]();
		}
	}

	/**
	 * Envía al back una acción que modifica datos (ADD, EDIT, DELETE). Si va bien, cierra el
	 * formulario y recarga la tabla; si no, muestra el código de error en el modal.
	 *
	 * @param {string} accion Acción.
	 * @returns {Promise<Object>} Respuesta del back.
	 */
	async peticionModificacion(accion) {
		const respuesta = await this.access_functions.peticionBack(this.nombreentidad, accion, this.construirDatos());
		if (respuesta && respuesta.ok) {
			this.dom.ocultar('Div_IU_form');
			await this.SEARCH(false);
		}
		else {
			this.dom.abrirModalError(respuesta ? respuesta.code : 'ERROR_CONEXION_BACK');
			this.idioma.aplicar();
		}
		return respuesta;
	}

	/**
	 * Da de alta en el back una tupla con los datos del formulario abierto.
	 *
	 * @returns {Promise<Object>} Respuesta del back.
	 */
	async ADD() {
		return this.peticionModificacion('ADD');
	}

	/**
	 * Modifica en el back la tupla con los datos del formulario abierto.
	 *
	 * @returns {Promise<Object>} Respuesta del back.
	 */
	async EDIT() {
		return this.peticionModificacion('EDIT');
	}

	/**
	 * Borra en el back la tupla del formulario abierto.
	 *
	 * @returns {Promise<Object>} Respuesta del back.
	 */
	async DELETE() {
		return this.peticionModificacion('DELETE');
	}

	/**
	 * Busca en el back y muestra el resultado en la tabla.
	 *
	 * @param {boolean} [conFormulario=false] true para filtrar con los campos del formulario de búsqueda;
	 * false para traer todas las tuplas.
	 * @returns {Promise<Object>} Respuesta del back.
	 */
	async SEARCH(conFormulario = false) {
		const datos = conFormulario ? this.construirDatos() : new FormData();
		const respuesta = await this.access_functions.peticionBack(this.nombreentidad, 'SEARCH', datos);
		this.dom.ocultar('Div_IU_form');

		if (respuesta && respuesta.code === 'RECORDSET_DATOS' && Array.isArray(respuesta.resource)) {
			this.createTable(respuesta.resource);
		}
		else if (respuesta && respuesta.code === 'RECORDSET_VACIO') {
			this.dom.mostrarMensajeTabla('IU_manage_table', 'RECORDSET_VACIO');
		}
		else {
			this.dom.mostrarMensajeTabla('IU_manage_table', 'RECORDSET_VACIO');
			this.dom.abrirModalError(respuesta ? respuesta.code : 'ERROR_CONEXION_BACK');
		}
		this.idioma.aplicar();
		return respuesta;
	}

	// ------------------------------------------------------------------ tabla

	/**
	 * Crea la tabla de datos con las tuplas recibidas. Las columnas son los atributos de la
	 * estructura que vienen en los datos. Por defecto se ocultan las contraseñas y los ficheros;
	 * el resto se puede elegir en el select de columnas.
	 *
	 * @param {Array<Object>} datos Tuplas a mostrar.
	 * @returns {HTMLTableElement} Tabla creada.
	 */
	createTable(datos) {
		const claves = datos.length > 0 ? Object.keys(datos[0]) : [];
		this.columnas = this.atributos.filter((a) => claves.includes(a));
		if (this.columnas.length === 0) {
			this.columnas = this.atributos.filter((a) => !this.dom.esFichero(this.def(a)));
		}
		if (this.columnasVisibles === null) {
			this.columnasVisibles = this.columnas.filter((a) => {
				const html = this.def(a).html || {};
				return html.type !== 'password' && html.type !== 'file';
			});
		}

		const tabla = this.dom.crearTabla(
			'IU_manage_table',
			this.columnas,
			datos,
			(atributo, valor) => this.mostrarValorTabla(atributo, valor),
			(accion, tupla) => this.CreateForm(accion, tupla)
		);
		this.dom.crearSelectorColumnas('seleccioncolumnas', this.columnas, this.columnasVisibles, (visibles) => {
			this.columnasVisibles = visibles;
			this.dom.aplicarColumnasVisibles(this.columnas, this.columnasVisibles);
		});
		this.dom.aplicarColumnasVisibles(this.columnas, this.columnasVisibles);
		this.idioma.aplicar();
		return tabla;
	}

	/**
	 * Devuelve cómo se muestra un valor en la tabla. Los arrays se unen con comas y los
	 * objetos se muestran como sus valores separados por ' - '. La clase de una entidad puede
	 * sobrescribirlo (por ejemplo, para mostrar un enlace o cambiar el formato de una fecha).
	 *
	 * @param {string} atributo Nombre del atributo.
	 * @param {*} valor Valor recibido del back.
	 * @returns {(string|Node)} Texto o elemento a mostrar.
	 */
	mostrarValorTabla(atributo, valor) {
		if (valor === null || valor === undefined) {
			return '';
		}
		if (Array.isArray(valor)) {
			return valor.map((v) => this.mostrarValorTabla(atributo, v)).join(', ');
		}
		if (typeof valor === 'object') {
			return Object.values(valor).join(' - ');
		}
		return String(valor);
	}
}
