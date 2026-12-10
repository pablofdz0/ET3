/**
 * Clase general de la aplicación, instanciada en el onload de index.html.
 *
 * @file Aplicacion_class.js
 */

/**
 * Arranque de la aplicación: datos del equipo, menú dinámico con las entidades de app/
 * (un subdirectorio por entidad, o estructuras sueltas),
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
	 * Obtiene las entidades de app/ leyendo el listado de directorios que genera el servidor web
	 * (Apache con Options Indexes, Live Server...). Solo es entidad lo que tiene una estructura:
	 * - cada subdirectorio de app/ con algún fichero .js que define una estructura (ver
	 *   contieneEstructura), con el nombre del directorio (app/persona/ → persona);
	 * - cada fichero .js suelto en app/ con "estructura" en el nombre que define una estructura
	 *   (estructura_persona.js → persona).
	 * Un directorio vacío, o con ficheros .js que no definen ninguna estructura, no sale en el menú.
	 *
	 * @returns {Promise<{entidades: Object<string, {directorio: string, ficheros: string[]}>, listado: boolean}>}
	 * Entidad → su directorio (relativo a app/, vacío si está suelta) y las rutas de sus ficheros
	 * .js relativas a app/, con los que definen una estructura primero; y si el listado se ha
	 * podido leer.
	 */
	async listarFicherosApp() {
		const resultado = { entidades: {}, listado: false };
		const base = new URL(Gestor.DIR_APP, document.baseURI);
		const raiz = await this.leerListado(base);
		if (raiz === null) {
			return resultado;
		}
		resultado.listado = true;
		for (const directorio of raiz.directorios) {
			const contenido = await this.leerListado(new URL(encodeURIComponent(directorio) + '/', base));
			if (contenido === null) {
				continue;
			}
			const ficheros = contenido.ficheros.map((f) => directorio + '/' + f);
			const conEstructura = [];
			for (const fichero of ficheros) {
				if (await this.contieneEstructura(fichero)) {
					conEstructura.push(fichero);
				}
			}
			if (conEstructura.length > 0) {
				resultado.entidades[directorio] = {
					directorio: directorio + '/',
					ficheros: [...conEstructura, ...ficheros.filter((f) => !conEstructura.includes(f))],
				};
			}
		}
		for (const fichero of raiz.ficheros) {
			if (!/estructura/i.test(fichero) || !(await this.contieneEstructura(fichero))) {
				continue;
			}
			const entidad = Aplicacion.nombreEntidadDesdeFichero(fichero);
			if (!(entidad in resultado.entidades)) {
				const clase = raiz.ficheros.filter((f) => f.toLowerCase() === (entidad + '_class.js').toLowerCase());
				resultado.entidades[entidad] = { directorio: '', ficheros: [fichero, ...clase] };
			}
		}
		return resultado;
	}

	/**
	 * Indica si un fichero de app/ define una estructura de entidad, leyendo su texto sin
	 * ejecutarlo: debe declarar una variable con un objeto (const, let o var X = {) que
	 * contenga las propiedades entity y attributes (con o sin comillas en el nombre).
	 *
	 * @param {string} fichero Ruta del fichero relativa a app/.
	 * @returns {Promise<boolean>} true si define una estructura.
	 */
	async contieneEstructura(fichero) {
		let texto;
		try {
			const respuesta = await fetch(Gestor.DIR_APP + fichero);
			if (!respuesta.ok) {
				return false;
			}
			texto = await respuesta.text();
		}
		catch (e) {
			return false;
		}
		const sinComentarios = texto.replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '');
		return /(?:const|let|var)\s+[A-Za-z_$][\w$]*\s*=\s*\{/.test(sinComentarios)
			&& /(?:\bentity|["']entity["'])\s*:/.test(sinComentarios)
			&& /(?:\battributes|["']attributes["'])\s*:/.test(sinComentarios);
	}

	/**
	 * Lee el listado html de un directorio del servidor y devuelve sus ficheros .js y sus
	 * subdirectorios (solo los que cuelgan directamente de él; se ignoran los enlaces al
	 * directorio padre, a otras rutas o de ordenación).
	 *
	 * @param {URL} url Dirección del directorio (terminada en /).
	 * @returns {Promise<({ficheros: string[], directorios: string[]}|null)>} Nombres de ficheros y
	 * subdirectorios, o null si no se puede leer el listado.
	 */
	async leerListado(url) {
		let html;
		try {
			const respuesta = await fetch(url);
			if (!respuesta.ok) {
				return null;
			}
			html = await respuesta.text();
		}
		catch (e) {
			return null;
		}
		const decodificar = (texto) => {
			try {
				return decodeURIComponent(texto);
			}
			catch (e) {
				return texto;
			}
		};
		const ruta = decodificar(url.pathname);
		const ficheros = new Set();
		const directorios = new Set();
		const documento = new DOMParser().parseFromString(html, 'text/html');
		documento.querySelectorAll('a[href]').forEach((enlace) => {
			const href = enlace.getAttribute('href');
			let destino;
			try {
				destino = new URL(href, url);
			}
			catch (e) {
				return;
			}
			const rutaDestino = decodificar(destino.pathname);
			if (destino.origin !== url.origin || !rutaDestino.startsWith(ruta)) {
				return;
			}
			const nombre = rutaDestino.substring(ruta.length).replace(/\/$/, '');
			if (nombre === '' || nombre.includes('/')) {
				return;
			}
			if (/\.js$/i.test(nombre)) {
				ficheros.add(nombre);
			}
			else if (href.split(/[?#]/)[0].endsWith('/') || !nombre.includes('.')) {
				directorios.add(nombre);
			}
		});
		return { ficheros: [...ficheros], directorios: [...directorios] };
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
	 * Crea el menú con una opción por cada entidad de app/ (cada subdirectorio que contiene una
	 * estructura y cada estructura suelta).
	 * Si no se puede leer el directorio, muestra un aviso en el menú.
	 *
	 * @returns {Promise<void>}
	 */
	async crearMenu() {
		this.ficherosApp = await this.listarFicherosApp();
		const entidades = Object.keys(this.ficherosApp.entidades).sort();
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