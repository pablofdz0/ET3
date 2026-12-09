/**
 * Gestor de entidades: carga dinámica de la estructura y de la clase de una entidad.
 *
 * @file Gestor_class.js
 */

/**
 * Se instancia al elegir una entidad en el menú. Carga dinámicamente (sin tenerlos en el
 * head del index.html) los ficheros de la entidad desde app/ (normalmente desde su directorio,
 * p.e. app/persona/) y crea el objeto que la gestiona:
 *
 * 1. Carga el fichero de estructura y obtiene la variable de estructura que define.
 * 2. Comprueba si existe la clase de la entidad (fichero ENTIDAD_class.js junto a su estructura, con una
 *    clase llamada como la entidad que extienda AbstractEntidad).
 * 3. Si existe, crea un objeto de esa clase; si no, de EntidadGeneral.
 * 4. Inicia la entidad (muestra su interfaz y carga sus datos).
 *
 * @class
 */
class Gestor {

	/**
	 * Crea el gestor de una entidad.
	 *
	 * @param {string} nombre Nombre de la entidad elegida en el menú.
	 * @param {{estructuras: Object<string, string>, ficheros: string[], listado: boolean}} ficherosApp
	 * Ficheros de app/: nombre de entidad → ruta de su estructura, rutas de todos los ficheros
	 * y si la lista viene del listado real del directorio.
	 * @param {Idioma} idioma Gestor de idiomas de la aplicación.
	 */
	constructor(nombre, ficherosApp, idioma) {
		/**
		 * Nombre de la entidad elegida.
		 *
		 * @type {string}
		 */
		this.nombre = nombre;
		/**
		 * Ficheros de app/.
		 *
		 * @type {Object}
		 */
		this.ficherosApp = ficherosApp;
		/**
		 * Gestor de idiomas.
		 *
		 * @type {Idioma}
		 */
		this.idioma = idioma;
		/**
		 * Objeto que gestiona la entidad.
		 *
		 * @type {(AbstractEntidad|null)}
		 */
		this.entidad = null;
	}

	/**
	 * Carga la entidad, crea el objeto que la gestiona y lo inicia.
	 *
	 * @returns {Promise<AbstractEntidad>} Objeto de la entidad.
	 * @throws {Error} Si no se puede cargar la estructura.
	 */
	async iniciar() {
		const fichero = this.ficherosApp.estructuras[this.nombre];
		const estructura = await this.cargarEstructura(fichero);
		const Clase = await this.obtenerClaseEntidad(estructura.entity, fichero);
		this.entidad = Clase ? new Clase(estructura, this.idioma) : new EntidadGeneral(estructura, this.idioma);
		await this.entidad.iniciar();
		return this.entidad;
	}

	/**
	 * Carga el fichero de estructura y devuelve la estructura que define.
	 *
	 * @param {string} fichero Ruta del fichero de estructura relativa a app/ (p.e. persona/estructura_persona.js).
	 * @returns {Promise<Object>} Estructura de la entidad.
	 * @throws {Error} Si el fichero no se carga o no define una estructura válida.
	 */
	async cargarEstructura(fichero) {
		const cargado = await Gestor.cargarScript(Gestor.DIR_APP + fichero);
		if (!cargado) {
			throw new Error('No se ha podido cargar ' + fichero);
		}
		const nombreVariable = await this.nombreVariableEstructura(fichero);
		const estructura = Gestor.leerGlobal(nombreVariable);
		if (!Gestor.esEstructura(estructura)) {
			throw new Error('El fichero ' + fichero + ' no define una estructura válida');
		}
		return estructura;
	}

	/**
	 * Averigua el nombre de la variable de estructura de un fichero. Primero prueba con
	 * estructura_ENTIDAD; si no existe, lee el fichero y toma la primera variable que
	 * declara con un objeto (const, let o var).
	 *
	 * @param {string} fichero Ruta del fichero de estructura relativa a app/ (p.e. persona/estructura_persona.js).
	 * @returns {Promise<string>} Nombre de la variable.
	 */
	async nombreVariableEstructura(fichero) {
		const porConvenio = 'estructura_' + this.nombre;
		if (Gestor.esEstructura(Gestor.leerGlobal(porConvenio))) {
			return porConvenio;
		}
		const respuesta = await fetch(Gestor.DIR_APP + fichero);
		const texto = await respuesta.text();
		const encontrada = texto.match(/(?:const|let|var)\s+([A-Za-z_$][\w$]*)\s*=\s*\{/);
		return encontrada ? encontrada[1] : porConvenio;
	}

	/**
	 * Comprueba si existe la clase de una entidad y, si existe, la devuelve.
	 * Busca el fichero ENTIDAD_class.js (sin distinguir mayúsculas), primero en el directorio de
	 * su estructura y si no en cualquier otro de app/; lo carga y comprueba que define una clase
	 * llamada como la entidad que extiende AbstractEntidad.
	 *
	 * @param {string} entity Nombre de la entidad (estructura.entity).
	 * @param {string} [ficheroEstructura=''] Ruta de la estructura relativa a app/.
	 * @returns {Promise<(Function|null)>} Clase de la entidad o null si no existe.
	 */
	async obtenerClaseEntidad(entity, ficheroEstructura = '') {
		const yaCargada = Gestor.leerGlobal(entity);
		if (Gestor.esClaseEntidad(yaCargada)) {
			return yaCargada;
		}
		const directorio = ficheroEstructura.substring(0, ficheroEstructura.lastIndexOf('/') + 1);
		const buscado = (entity + '_class.js').toLowerCase();
		const candidatos = this.ficherosApp.ficheros.filter((f) => f.substring(f.lastIndexOf('/') + 1).toLowerCase() === buscado);
		const fichero = candidatos.find((f) => f.toLowerCase() === (directorio + buscado).toLowerCase()) || candidatos[0];
		if (!fichero && this.ficherosApp.listado) {
			return null;
		}
		const cargado = await Gestor.cargarScript(Gestor.DIR_APP + (fichero || directorio + entity + '_class.js'));
		if (!cargado) {
			return null;
		}
		const clase = Gestor.leerGlobal(entity);
		return Gestor.esClaseEntidad(clase) ? clase : null;
	}

	/**
	 * Carga un fichero js añadiendo un elemento script a la página. Cada fichero se carga
	 * una sola vez (volver a cargar una estructura con const daría error de redeclaración).
	 *
	 * @param {string} ruta Ruta del fichero.
	 * @returns {Promise<boolean>} true si se ha cargado (o ya estaba cargado); false si falla.
	 */
	static cargarScript(ruta) {
		if (Gestor.cargados.has(ruta)) {
			return Promise.resolve(true);
		}
		return new Promise((resolve) => {
			const script = document.createElement('script');
			script.src = ruta;
			script.onload = () => {
				Gestor.cargados.add(ruta);
				resolve(true);
			};
			script.onerror = () => {
				script.remove();
				resolve(false);
			};
			document.head.append(script);
		});
	}

	/**
	 * Devuelve el valor de una variable o clase global por su nombre, también si está
	 * declarada con const, let o class. El nombre se comprueba antes para que solo pueda
	 * ser un identificador.
	 *
	 * @param {string} nombre Nombre de la variable.
	 * @returns {*} Valor de la variable o undefined si no existe.
	 */
	static leerGlobal(nombre) {
		if (!/^[A-Za-z_$][\w$]*$/.test(String(nombre))) {
			return undefined;
		}
		try {
			return Function('return typeof ' + nombre + ' !== "undefined" ? ' + nombre + ' : undefined;')();
		}
		catch (e) {
			return undefined;
		}
	}

	/**
	 * Indica si un valor tiene la forma de una estructura de entidad (entity y attributes).
	 *
	 * @param {*} valor Valor a comprobar.
	 * @returns {boolean} true si es una estructura.
	 */
	static esEstructura(valor) {
		return Boolean(valor) && typeof valor === 'object' && typeof valor.entity === 'string'
			&& Boolean(valor.attributes) && typeof valor.attributes === 'object';
	}

	/**
	 * Indica si un valor es una clase de entidad (extiende AbstractEntidad).
	 *
	 * @param {*} valor Valor a comprobar.
	 * @returns {boolean} true si es una clase de entidad.
	 */
	static esClaseEntidad(valor) {
		return typeof valor === 'function' && valor.prototype instanceof AbstractEntidad;
	}
}

/**
 * Directorio de las estructuras y clases de entidad (relativo a index.html).
 *
 * @type {string}
 */
Gestor.DIR_APP = './app/';

/**
 * Rutas de los ficheros ya cargados.
 *
 * @type {Set<string>}
 */
Gestor.cargados = new Set();
