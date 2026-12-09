/**
 * Clase general de entidad.
 *
 * @file EntidadGeneral_class.js
 */

/**
 * Entidad general: la que crea el Gestor cuando una entidad no tiene clase propia (ENTIDAD_class.js en app/).
 * Toda su gestión sale de la estructura, a través de AbstractEntidad.
 *
 * @class
 * @extends AbstractEntidad
 */
class EntidadGeneral extends AbstractEntidad {

	/**
	 * Crea la entidad general.
	 *
	 * @param {Object} estructura Estructura de la entidad.
	 * @param {Idioma} idioma Gestor de idiomas de la aplicación.
	 */
	constructor(estructura, idioma) {
		super(estructura, idioma);
	}
}
