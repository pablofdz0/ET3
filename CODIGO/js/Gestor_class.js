/**
 * Gestor de entidades: carga dinámica de la estructura y de la clase de una entidad.
 *
 * @file Gestor_class.js
 */

/**
 * Se instancia al elegir una entidad en el menú. Carga dinámicamente (sin tenerlos en el
 * head del index.html) los ficheros de la entidad desde su directorio de app/ y crea el
 * objeto que la gestiona:
 *
 * 1. Busca la estructura entre los ficheros de la entidad: prueba primero los que tienen
 *    "estructura" en el nombre, después el resto (salvo los *_class.js) y se queda con el
 *    primero que define un objeto con entity y attributes, se llame como se llame.
 * 2. Comprueba si existe la clase de la entidad: carga los demás ficheros del directorio
 *    (primero ENTIDAD_class.js y otros *_class.js) hasta encontrar una clase llamada como la
 *    entidad (o con la primera letra en mayúscula) que extienda AbstractEntidad.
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
	 * @param {{entidades: Object<string, {directorio: string, ficheros: string[]}>, listado: boolean}} ficherosApp
	 * Entidades de app/ con sus ficheros (ver Aplicacion.listarFicherosApp).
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
		 * Entidades de app/ con sus ficheros.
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
	 * @throws {Error} Si no se encuentra la estructura de la entidad.
	 */
	async iniciar() {
		const info = this.ficherosApp.entidades[this.nombre];
		if (!info) {
			throw new Error('No hay ficheros para la entidad ' + this.nombre);
		}
		const { estructura, fichero } = await this.cargarEstructura(info.ficheros);
		const Clase = await this.obtenerClaseEntidad(estructura.entity, info, fichero);
		this.entidad = Clase ? new Clase(estructura, this.idioma) : new EntidadGeneral(estructura, this.idioma);
		await this.entidad.iniciar();
		return this.entidad;
	}

	/**
	 * Ordena los ficheros de una entidad para buscar su estructura: primero los que tienen
	 * "estructura" en el nombre, después los demás y al final los *_class.js.
	 *
	 * @param {string[]} ficheros Rutas de los ficheros de la entidad (relativas a app/).
	 * @returns {string[]} Rutas ordenadas.
	 */
	static ordenarCandidatosEstructura(ficheros) {
		const nombre = (f) => f.substring(f.lastIndexOf('/') + 1);
		const prioridad = (f) => (/estructura/i.test(nombre(f)) ? 0 : (/_class\.js$/i.test(nombre(f)) ? 2 : 1));
		return [...ficheros].sort((a, b) => prioridad(a) - prioridad(b));
	}

	/**
	 * Carga los ficheros de la entidad, en el orden de ordenarCandidatosEstructura, hasta encontrar
	 * uno que defina una estructura válida.
	 *
	 * @param {string[]} ficheros Rutas de los ficheros de la entidad (relativas a app/).
	 * @returns {Promise<{estructura: Object, fichero: string}>} Estructura y fichero que la define.
	 * @throws {Error} Si ningún fichero define una estructura válida.
	 */
	async cargarEstructura(ficheros) {
		for (const fichero of Gestor.ordenarCandidatosEstructura(ficheros)) {
			if (!(await Gestor.cargarScript(Gestor.DIR_APP + fichero))) {
				continue;
			}
			const nombreVariable = await this.nombreVariableEstructura(fichero);
			const estructura = nombreVariable ? Gestor.leerGlobal(nombreVariable) : undefined;
			if (Gestor.esEstructura(estructura)) {
				return { estructura: estructura, fichero: fichero };
			}
		}
		throw new Error('Ningún fichero de la entidad ' + this.nombre + ' define una estructura válida');
	}

	/**
	 * Averigua el nombre de la variable de estructura que define un fichero ya cargado. Lee el
	 * fichero y prueba, en orden, cada variable que declara con un objeto (const, let o var)
	 * hasta encontrar una con forma de estructura.
	 *
	 * @param {string} fichero Ruta del fichero relativa a app/.
	 * @returns {Promise<(string|null)>} Nombre de la variable o null si no define ninguna estructura.
	 */
	async nombreVariableEstructura(fichero) {
		let texto = '';
		try {
			const respuesta = await fetch(Gestor.DIR_APP + fichero);
			texto = await respuesta.text();
		}
		catch (e) {
			return null;
		}
		for (const declaracion of texto.matchAll(/(?:const|let|var)\s+([A-Za-z_$][\w$]*)\s*=\s*\{/g)) {
			if (Gestor.esEstructura(Gestor.leerGlobal(declaracion[1]))) {
				return declaracion[1];
			}
		}
		return null;
	}

	/**
	 * Devuelve la clase de la entidad si ya está cargada: una clase global llamada como la entidad
	 * (o con la primera letra en mayúscula) que extiende AbstractEntidad.
	 *
	 * @param {string} entity Nombre de la entidad.
	 * @returns {(Function|null)} Clase de la entidad o null.
	 */
	static claseCargada(entity) {
		for (const nombre of [entity, entity.charAt(0).toUpperCase() + entity.slice(1)]) {
			const clase = Gestor.leerGlobal(nombre);
			if (Gestor.esClaseEntidad(clase)) {
				return clase;
			}
		}
		return null;
	}

	/**
	 * Comprueba si existe la clase de una entidad y, si existe, la devuelve. Carga los ficheros
	 * de la entidad que no son su estructura (primero ENTIDAD_class.js, después otros *_class.js
	 * y después el resto) hasta que aparece la clase (ver claseCargada).
	 *
	 * @param {string} entity Nombre de la entidad (estructura.entity).
	 * @param {{directorio: string, ficheros: string[]}} info Directorio y ficheros de la entidad.
	 * @param {string} ficheroEstructura Fichero de la estructura (no se vuelve a cargar).
	 * @returns {Promise<(Function|null)>} Clase de la entidad o null si no existe.
	 */
	async obtenerClaseEntidad(entity, info, ficheroEstructura) {
		let clase = Gestor.claseCargada(entity);
		if (clase) {
			return clase;
		}
		const nombre = (f) => f.substring(f.lastIndexOf('/') + 1).toLowerCase();
		const prioridad = (f) => (nombre(f) === (entity + '_class.js').toLowerCase() ? 0 : (/_class\.js$/.test(nombre(f)) ? 1 : 2));
		let candidatos = info.ficheros.filter((f) => f !== ficheroEstructura).sort((a, b) => prioridad(a) - prioridad(b));
		if (!this.ficherosApp.listado) {
			candidatos = [info.directorio + entity + '_class.js'];
		}
		for (const fichero of candidatos) {
			if (await Gestor.cargarScript(Gestor.DIR_APP + fichero)) {
				clase = Gestor.claseCargada(entity);
				if (clase) {
					return clase;
				}
			}
		}
		return null;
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