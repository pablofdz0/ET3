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
 * la clase propia de una entidad (app/ENTIDAD/ENTIDAD_class.js), que puede añadir:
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
		/**
		 * Acciones que aparecen como icono en cada fila de la tabla. Una clase de entidad puede
		 * cambiarlas en su constructor (por ejemplo, una relación sin EDIT).
		 *
		 * @type {string[]}
		 */
		this.accionesTabla = Dom.ACCIONES_FILA.slice();
		/**
		 * Botones de la cabecera de la gestión (ADD y SEARCH). Una clase de entidad puede quitarlos.
		 *
		 * @type {string[]}
		 */
		this.accionesCabecera = ['ADD', 'SEARCH'];
		/**
		 * Indica si se muestra el selector de columnas de la tabla.
		 *
		 * @type {boolean}
		 */
		this.selectorColumnas = true;
		/**
		 * Tuplas de otras entidades ya cargadas del back (entidad → tuplas), ver cargarTuplas.
		 *
		 * @type {Object<string, Array<Object>>}
		 */
		this.tuplasRelacionadas = {};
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
		this.dom.vaciar('seleccioncolumnas');
		for (const accion of ['ADD', 'SEARCH']) {
			if (this.accionesCabecera.includes(accion)) {
				this.dom.mostrar('boton' + accion, 'inline');
			}
			else {
				this.dom.ocultar('boton' + accion);
			}
		}
		for (const id of ['label_seleccioncolumnas', 'seleccioncolumnas']) {
			if (this.selectorColumnas) {
				this.dom.mostrar(id, 'inline-block');
			}
			else {
				this.dom.ocultar(id);
			}
		}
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
	 * atributo o, si no existe, su primer valor. En los campos de varios valores devuelve el
	 * array completo.
	 *
	 * @param {Object} tupla Tupla del back.
	 * @param {string} atributo Nombre del atributo.
	 * @returns {*} Valor del atributo.
	 */
	valorTupla(tupla, atributo) {
		const valor = tupla[atributo];
		// en un campo de varios valores el back devuelve un array: se conserva entero
		if (Array.isArray(valor) && this.dom.esMultivalor(this.def(atributo))) {
			return valor.map((v) => this.valorClave(atributo, v));
		}
		return this.valorClave(atributo, valor);
	}

	/**
	 * Obtiene el valor simple de un atributo que el back puede devolver como valor, como objeto
	 * (clave foránea con sus datos) o como array de objetos. Del objeto se toma la propiedad con
	 * el nombre del atributo o, si no existe, su primer valor.
	 *
	 * @param {string} atributo Nombre del atributo.
	 * @param {*} valor Valor recibido del back.
	 * @returns {*} Valor simple.
	 */
	valorClave(atributo, valor) {
		if (Array.isArray(valor)) {
			valor = valor[0];
		}
		if (valor !== null && valor !== undefined && typeof valor === 'object') {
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
			const { parametro, codigo } = this.validaciones.leerRegla(regla, reglas[regla], atributo);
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
	 * Los campos que admiten varios valores (html.multiple en select, radio, checkbox o file)
	 * se envían como array: una entrada ATRIBUTO[] por cada valor marcado o fichero elegido.
	 * Si no hay ninguno se envía ATRIBUTO vacío (en un fichero, un fichero vacío, como hace un
	 * formulario html).
	 *
	 * @returns {FormData} Datos del formulario.
	 */
	construirDatos() {
		const datos = new FormData();
		for (const atributo of this.atributosForm) {
			const def = this.def(atributo);
			const multiple = Boolean((def.html || {}).multiple);
			if (this.dom.esFichero(def)) {
				const ficheros = this.dom.getFicheros(atributo, def);
				if (ficheros.length === 0) {
					datos.append(atributo, new File([], ''));
				}
				for (const fichero of ficheros) {
					datos.append(multiple ? atributo + '[]' : atributo, fichero);
				}
			}
			else if (this.dom.esMultivalor(def)) {
				const valores = this.dom.getValores(atributo, def);
				if (valores.length === 0) {
					datos.append(atributo, '');
				}
				for (const valor of valores) {
					datos.append(atributo + '[]', valor);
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
			await this.createTable(respuesta.resource);
		}
		else if (respuesta && respuesta.code === 'RECORDSET_VACIO') {
			await this.createTable([]);
		}
		else {
			this.dom.mostrarMensajeTabla('IU_manage_table', 'text_tabla_vacia');
			this.dom.abrirModalError(respuesta ? respuesta.code : 'ERROR_CONEXION_BACK');
		}
		this.idioma.aplicar();
		return respuesta;
	}

	// ------------------------------------------------------------------ tabla

	/**
	 * Crea la tabla de datos con las tuplas recibidas. Las columnas son los atributos de la
	 * estructura que vienen en los datos. Por defecto se ocultan las contraseñas y los ficheros;
	 * el resto se puede elegir en el select de columnas. Cada fila lleva los iconos de
	 * this.accionesTabla. Sin datos muestra el mensaje de búsqueda vacía.
	 *
	 * Una clase de entidad puede sobrescribirlo para mostrar los datos de otra forma
	 * (por ejemplo, una matriz de checkboxes para una relación).
	 *
	 * @param {Array<Object>} datos Tuplas a mostrar (vacío si la búsqueda no da resultados).
	 * @returns {(HTMLTableElement|null|Promise)} Tabla creada, o null si no hay datos.
	 */
	createTable(datos) {
		if (datos.length === 0) {
			this.dom.mostrarMensajeTabla('IU_manage_table', 'text_tabla_vacia');
			this.idioma.aplicar();
			return null;
		}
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
			(accion, tupla) => this.CreateForm(accion, tupla),
			this.accionesTabla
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

	// ------------------------------------------------------------------ utilidades para las clases de entidad

	/**
	 * Pide al back todas las tuplas de otra entidad (SEARCH vacío) y las guarda para no repetir
	 * la petición. Sirve para rellenar selects de claves foráneas o construir vistas de relación.
	 *
	 * @param {string} entidad Nombre de la entidad en el back.
	 * @param {boolean} [recargar=false] true para pedirlas otra vez aunque ya estén cargadas.
	 * @returns {Promise<Array<Object>>} Tuplas de la entidad (vacío si no hay o hay error).
	 */
	async cargarTuplas(entidad, recargar = false) {
		if (!recargar && this.tuplasRelacionadas[entidad]) {
			return this.tuplasRelacionadas[entidad];
		}
		const respuesta = await this.access_functions.peticionBack(entidad, 'SEARCH');
		const tuplas = (respuesta && respuesta.code === 'RECORDSET_DATOS' && Array.isArray(respuesta.resource))
			? respuesta.resource : [];
		this.tuplasRelacionadas[entidad] = tuplas;
		return tuplas;
	}

	/**
	 * Devuelve el texto 'id - texto' de una clave foránea buscándola en las tuplas de la entidad
	 * relacionada. Si no la encuentra pero el back ha mandado la clave como objeto con el texto,
	 * lo usa; si no, devuelve solo el id.
	 *
	 * @param {string} atributo Nombre de la clave (igual que el atributo id de la entidad relacionada).
	 * @param {*} valor Valor recibido del back.
	 * @param {Array<Object>} tuplas Tuplas de la entidad relacionada (ver cargarTuplas).
	 * @param {(string|string[])} campotexto Atributo o atributos de texto de la entidad relacionada.
	 * @returns {string} Texto a mostrar.
	 */
	textoRelacionado(atributo, valor, tuplas, campotexto) {
		const id = this.valorClave(atributo, valor);
		if (id === null || id === undefined || id === '') {
			return '';
		}
		let tupla = tuplas.find((t) => String(t[atributo]) === String(id));
		if (!tupla) {
			const original = Array.isArray(valor) ? valor[0] : valor;
			tupla = (original && typeof original === 'object') ? Object.assign({ [atributo]: id }, original) : { [atributo]: id };
		}
		return this.dom.textoTupla(tupla, atributo, campotexto);
	}

	/**
	 * Cambia el campo de un atributo del formulario abierto por un select con las tuplas de otra
	 * entidad (clave foránea). Se usa en ajustarFormulario. Mantiene el id y el name, el valor que
	 * tuviera, el bloqueo (solo lectura) y la validación de la acción. Si el valor no está entre
	 * las tuplas se añade como opción para no perderlo.
	 *
	 * @param {string} atributo Nombre del atributo (igual que el atributo id de la entidad relacionada).
	 * @param {Array<Object>} tuplas Tuplas de la entidad relacionada (ver cargarTuplas).
	 * @param {(string|string[])} campotexto Atributo o atributos que se muestran junto al id.
	 * @param {string} accion Acción del formulario.
	 * @returns {(HTMLSelectElement|null)} Select creado o null si el campo no está en el formulario.
	 */
	campoComoSelect(atributo, tuplas, campotexto, accion) {
		const campo = document.getElementById(atributo);
		if (!campo) {
			return null;
		}
		const valor = campo.value;
		const bloqueado = campo.readOnly || campo.disabled;
		const select = this.dom.crearSelectTuplas(atributo, tuplas, atributo, campotexto, !bloqueado);
		if (valor !== '' && !tuplas.some((t) => String(t[atributo]) === String(valor))) {
			const opcion = this.dom.crearElemento('option', { value: valor });
			opcion.textContent = valor;
			select.append(opcion);
		}
		select.value = valor;
		if (bloqueado) {
			select.disabled = true;
			select.classList.add('campo_bloqueado');
		}
		campo.replaceWith(select);

		if (['ADD', 'EDIT', 'SEARCH'].includes(accion) && this.reglas(atributo, accion)) {
			this.dom.colocarValidacion(atributo, this.def(atributo), () => this.validar_campo(atributo, accion));
		}
		return select;
	}

	/**
	 * Envía una acción al back con unos valores dados, sin pasar por el formulario
	 * (por ejemplo, al marcar una casilla de una matriz de relación). No recarga la tabla.
	 *
	 * @param {string} accion Acción (ADD, EDIT, DELETE, SEARCH).
	 * @param {Object<string, *>} valores Atributo → valor a enviar (un array se envía como ATRIBUTO[]).
	 * @returns {Promise<Object>} Respuesta del back.
	 */
	async peticionDatos(accion, valores) {
		const datos = new FormData();
		for (const atributo in valores) {
			if (Array.isArray(valores[atributo])) {
				valores[atributo].forEach((v) => datos.append(atributo + '[]', v));
			}
			else {
				datos.append(atributo, valores[atributo]);
			}
		}
		return this.access_functions.peticionBack(this.nombreentidad, accion, datos);
	}
}