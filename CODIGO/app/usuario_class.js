/**
 * Clase de la entidad usuario.
 *
 * @file usuario_class.js
 */

/**
 * Entidad usuario. Toda la gestión sale de su estructura (AbstractEntidad); esta clase solo
 * añade la validación personalizada del DNI.
 *
 * @class
 * @extends AbstractEntidad
 */
class usuario extends AbstractEntidad {

	/**
	 * Crea la entidad usuario.
	 *
	 * @param {Object} estructura Estructura de usuario.
	 * @param {Idioma} idioma Gestor de idiomas de la aplicación.
	 */
	constructor(estructura, idioma) {
		super(estructura, idioma);
	}

	/**
	 * Validación personalizada del DNI: la letra debe corresponder con el número (módulo 23).
	 *
	 * @param {string} valor DNI.
	 * @returns {boolean} true si la letra es correcta.
	 */
	specialized_test_dni(valor) {
		const letras = 'TRWAGMYFPDXBNJZSQVHLCKE';
		const encontrado = /^([0-9]{8})([A-Z])$/.exec(valor);
		return Boolean(encontrado) && letras[parseInt(encontrado[1], 10) % 23] === encontrado[2];
	}
}
