/**
 * Acceso al back del profesor.
 *
 * @file ExternalAccess_class.js
 */

/**
 * Envía peticiones al back. Cada petición lleva un FormData con los datos de la tupla
 * más el nombre de la entidad (controlador) y la acción a realizar (action).
 *
 * @class
 */
class ExternalAccess {

	/**
	 * Crea el objeto de acceso al back.
	 *
	 * @param {string} [url=ExternalAccess.URL_BACK] Dirección del back.
	 */
	constructor(url = ExternalAccess.URL_BACK) {
		/**
		 * Dirección del back.
		 *
		 * @type {string}
		 */
		this.url = url;
	}

	/**
	 * Hace una petición POST al back y devuelve su respuesta ya convertida desde JSON.
	 * La respuesta del back tiene la forma {ok, code, resource}.
	 *
	 * @param {string} controlador Nombre de la entidad en el back.
	 * @param {string} action Acción a realizar (ADD, EDIT, DELETE, SEARCH...).
	 * @param {FormData} [datos=new FormData()] Datos a enviar.
	 * @returns {Promise<Object>} Respuesta del back. Si no se puede conectar devuelve
	 * {ok: false, code: 'ERROR_CONEXION_BACK', resource: null}.
	 */
	async peticionBack(controlador, action, datos = new FormData()) {
		datos.append('controlador', controlador);
		datos.append('action', action);
		try {
			const respuesta = await fetch(this.url, { method: 'POST', body: datos });
			if (!respuesta.ok) {
				return { ok: false, code: 'ERROR_CONEXION_BACK', resource: null };
			}
			return await respuesta.json();
		}
		catch (error) {
			console.error('Error al acceder al back:', error);
			return { ok: false, code: 'ERROR_CONEXION_BACK', resource: null };
		}
	}
}

/**
 * Dirección del back por defecto.
 *
 * @type {string}
 */
ExternalAccess.URL_BACK = 'http://193.147.87.202/ET2/index.php';
