/**
 * Clase general de la aplicación, instanciada en el onload de index.html.
 *
 * @file Aplicacion_class.js
 */

/**
 * Arranque de la aplicación: datos del equipo, menú dinámico con las entidades de app/,
 * selección de entidad (a través de Gestor) e idioma.
 *
 * @class
 */
class Aplicacion {

	/**
	 * Crea la aplicación.
	 */
	constructor() {
		/**
		 * Gestor de idiomas.
		 *
		 * @type {Idioma}
		 */
		this.idioma = new Idioma();
		/**
		 * Manipulación del DOM.
		 *
		 * @type {Dom}
		 */
		this.dom = new Dom();
		/**
		 * Ficheros de app/ (ver listarFicherosApp).
		 *
		 * @type {(Object|null)}
		 */
		this.ficherosApp = null;
		/**
		 * Gestor de la entidad elegida.
		 *
		 * @type {(Gestor|null)}
		 */
		this.gestor = null;
	}

	/**
	 * Inicia la aplicación: prepara la página, muestra los datos del equipo, crea el menú
	 * y traduce la interfaz.
	 *
	 * @returns {Promise<void>}
	 */
	async iniciar() {
		this.dom.ocultar('div-menu');
		this.dom.ocultar('Div_IU_form');
		this.dom.ocultar('IU_manage_entity');
		this.dom.cerrarModalError();
		this.mostrarDatosEquipo();
		this.idioma.aplicar();
		await this.crearMenu();
		this.idioma.aplicar();
	}

	/**
	 * Cambia el idioma de la interfaz.
	 *
	 * @param {string} lang Código del idioma (ES, EN).
	 * @returns {void}
	 */
	cambiarIdioma(lang) {
		this.idioma.setIdioma(lang);
	}

	/**
	 * Muestra u oculta el menú de entidades.
	 *
	 * @returns {void}
	 */
	alternarMenu() {
		const menu = document.getElementById('div-menu');
		menu.style.display = (menu.style.display === 'none') ? 'block' : 'none';
	}

	// ------------------------------------------------------------------ datos del equipo

	/**
	 * Muestra en la página los datos de los alumnos leídos de la variable
	 * def_datos_NOMBREEQUIPO (fichero ET3_Datos_NOMBREEQUIPO.js).
	 *
	 * @returns {void}
	 */
	mostrarDatosEquipo() {
		const contenedor = document.getElementById('datos_equipo');
		contenedor.innerHTML = '';
		const datos = Gestor.leerGlobal('def_datos_' + Aplicacion.NOMBRE_EQUIPO);
		if (!Array.isArray(datos)) {
			contenedor.append(this.dom.crearElemento('p', { class: 'error_campo' }, 'ERROR_DATOS_EQUIPO'));
			return;
		}
		const tabla = this.dom.crearElemento('table', { id: 'tabla_equipo' });
		const cabecera = this.dom.crearElemento('tr');
		for (const campo of Aplicacion.CAMPOS_EQUIPO) {
			cabecera.append(this.dom.crearElemento('th', {}, 'equipo_' + campo));
		}
		tabla.append(cabecera);
		for (const alumno of datos) {
			const fila = this.dom.crearElemento('tr');
			for (const campo of Aplicacion.CAMPOS_EQUIPO) {
				const celda = this.dom.crearElemento('td');
				celda.textContent = alumno[campo] === undefined ? '' : alumno[campo];
				fila.append(celda);
			}
			tabla.append(fila);
		}
		contenedor.append(tabla);
	}

	// ------------------------------------------------------------------ menú

	/**
	 * Obtiene los ficheros del directorio app/ leyendo el listado que genera el servidor web
	 * (Apache con Options Indexes). Los ficheros .js cuyo nombre contiene "estructura" son
	 * estructuras de entidad; el nombre de la entidad es el nombre del fichero sin
	 * "estructura" ni la extensión (estructura_persona.js → persona).
	 *
	 * @returns {Promise<{estructuras: Object<string, string>, ficheros: string[], listado: boolean}>}
	 * Entidad → fichero de estructura, todos los ficheros y si el listado se ha podido leer.
	 */
	async listarFicherosApp() {
		const resultado = { estructuras: {}, ficheros: [], listado: false };
		let html;
		try {
			const respuesta = await fetch(Gestor.DIR_APP);
			if (!respuesta.ok) {
				return resultado;
			}
			html = await respuesta.text();
		}
		catch (e) {
			return resultado;
		}
		const documento = new DOMParser().parseFromString(html, 'text/html');
		const ficheros = new Set();
		documento.querySelectorAll('a[href]').forEach((enlace) => {
			const href = enlace.getAttribute('href').split(/[?#]/)[0];
			let nombre = href.substring(href.lastIndexOf('/') + 1);
			try {
				nombre = decodeURIComponent(nombre);
			}
			catch (e) {
				// se deja el nombre tal cual
			}
			if (/^[^\/\\]+\.js$/i.test(nombre)) {
				ficheros.add(nombre);
			}
		});
		resultado.ficheros = [...ficheros];
		resultado.listado = true;
		for (const fichero of resultado.ficheros) {
			if (/estructura/i.test(fichero)) {
				resultado.estructuras[Aplicacion.nombreEntidadDesdeFichero(fichero)] = fichero;
			}
		}
		return resultado;
	}

	/**
	 * Obtiene el nombre de la entidad a partir del nombre de su fichero de estructura.
	 *
	 * @param {string} fichero Nombre del fichero (p.e. estructura_persona.js o persona_estructura.js).
	 * @returns {string} Nombre de la entidad (p.e. persona).
	 */
	static nombreEntidadDesdeFichero(fichero) {
		const base = fichero.replace(/\.js$/i, '');
		const nombre = base.replace(/estructura/i, '').replace(/^[_\-.]+|[_\-.]+$/g, '');
		return nombre === '' ? base : nombre;
	}

	/**
	 * Crea el menú con una opción por cada estructura encontrada en app/.
	 * Si no se puede leer el directorio, muestra un aviso en el menú.
	 *
	 * @returns {Promise<void>}
	 */
	async crearMenu() {
		this.ficherosApp = await this.listarFicherosApp();
		const entidades = Object.keys(this.ficherosApp.estructuras).sort();
		if (entidades.length === 0) {
			const lista = document.getElementById('lista_menu');
			lista.innerHTML = '';
			lista.append(this.dom.crearElemento('li', { class: 'error_campo' }, 'ERROR_LISTADO_APP'));
			return;
		}
		this.dom.crearMenu('lista_menu', entidades, (nombre) => this.seleccionarEntidad(nombre));
	}

	/**
	 * Abre la gestión de una entidad: crea un Gestor que carga sus ficheros y crea su objeto.
	 *
	 * @param {string} nombre Nombre de la entidad elegida.
	 * @returns {Promise<(AbstractEntidad|null)>} Objeto de la entidad o null si no se ha podido cargar.
	 */
	async seleccionarEntidad(nombre) {
		this.dom.ocultar('div-menu');
		this.gestor = new Gestor(nombre, this.ficherosApp, this.idioma);
		try {
			return await this.gestor.iniciar();
		}
		catch (error) {
			console.error(error);
			this.dom.abrirModalError('ERROR_CARGA_ENTIDAD');
			this.idioma.aplicar();
			return null;
		}
	}

	/**
	 * Abre un formulario de la entidad actual (botones ADD y SEARCH de la página).
	 *
	 * @param {string} accion Acción del formulario.
	 * @returns {void}
	 */
	abrirFormulario(accion) {
		if (this.gestor && this.gestor.entidad) {
			this.gestor.entidad.CreateForm(accion);
		}
	}

	/**
	 * Cierra el formulario abierto.
	 *
	 * @returns {void}
	 */
	cerrarFormulario() {
		this.dom.ocultar('Div_IU_form');
	}
}

/**
 * Nombre del equipo: forma el nombre de la variable de datos del equipo (def_datos_NOMBRE).
 *
 * @type {string}
 */
Aplicacion.NOMBRE_EQUIPO = 'NombreEquipo';

/**
 * Campos de cada alumno en los datos del equipo, en el orden en que se muestran.
 *
 * @type {string[]}
 */
Aplicacion.CAMPOS_EQUIPO = ['entrega', 'nombre', 'dni', 'horas'];
