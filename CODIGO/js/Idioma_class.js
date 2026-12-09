/**
 * Gestión de idiomas de la interfaz.
 *
 * @file Idioma_class.js
 */

/**
 * Traduce la interfaz en tiempo real.
 *
 * Los elementos traducibles llevan el atributo data-texto con su clave
 * (data-texto-title para title y alt, data-texto-placeholder para placeholder).
 * Si una clave no está en el diccionario, se genera su traducción en ese momento
 * y se guarda en memoria (no se pueden escribir ficheros desde JS):
 * - en un código de error (data-error="1") se muestra el código seguido de -ES o -EN;
 * - en un texto de interfaz se muestra la clave en formato legible.
 *
 * @class
 */
class Idioma {

	/**
	 * Crea el gestor de idiomas con los diccionarios cargados.
	 *
	 * @param {Object<string, Object<string, string>>} [diccionarios] Diccionarios por código de idioma.
	 * Por defecto {ES: textos_ES, EN: textos_EN}.
	 */
	constructor(diccionarios = { ES: textos_ES, EN: textos_EN }) {
		/**
		 * Diccionarios por idioma.
		 *
		 * @type {Object<string, Object<string, string>>}
		 */
		this.diccionarios = diccionarios;
		/**
		 * Idioma activo.
		 *
		 * @type {string}
		 */
		this.lang = this.leerIdiomaGuardado();
	}

	/**
	 * Lee el idioma guardado en el navegador. Si no hay ninguno o no es válido devuelve ES.
	 *
	 * @returns {string} Código del idioma.
	 */
	leerIdiomaGuardado() {
		let guardado = null;
		try {
			guardado = localStorage.getItem('lang');
		}
		catch (e) {
			guardado = null;
		}
		return (guardado && this.diccionarios[guardado]) ? guardado : 'ES';
	}

	/**
	 * Cambia el idioma activo, lo guarda en el navegador y vuelve a traducir la página.
	 *
	 * @param {string} lang Código del idioma (ES, EN).
	 * @returns {void}
	 */
	setIdioma(lang) {
		if (!this.diccionarios[lang]) {
			return;
		}
		this.lang = lang;
		try {
			localStorage.setItem('lang', lang);
		}
		catch (e) {
			// el navegador no deja guardar: el idioma se mantiene solo en esta sesión
		}
		this.aplicar();
	}

	/**
	 * Devuelve la traducción de una clave en el idioma activo.
	 * Si no existe, la genera, la guarda en el diccionario en memoria y la devuelve.
	 *
	 * @param {string} clave Clave de traducción.
	 * @param {boolean} [esError=false] true si la clave es un código de error.
	 * @returns {string} Texto traducido.
	 */
	traducir(clave, esError = false) {
		const diccionario = this.diccionarios[this.lang];
		if (Object.prototype.hasOwnProperty.call(diccionario, clave)) {
			return diccionario[clave];
		}
		const generado = esError ? clave + '-' + this.lang : Idioma.textoLegible(clave);
		diccionario[clave] = generado;
		return generado;
	}

	/**
	 * Convierte una clave en un texto legible: quita el prefijo de tipo de clave,
	 * cambia los guiones bajos por espacios y pone la primera letra en mayúscula.
	 * Por ejemplo, 'entidad_nombre_persona' pasa a ser 'Nombre persona'.
	 *
	 * @param {string} clave Clave de traducción.
	 * @returns {string} Texto legible.
	 */
	static textoLegible(clave) {
		const sinprefijo = String(clave).replace(/^(menu|entidad|accion|text)_/, '');
		const texto = sinprefijo.replace(/_/g, ' ').trim();
		return texto.charAt(0).toUpperCase() + texto.slice(1);
	}

	/**
	 * Traduce todos los elementos marcados con data-texto, data-texto-title y
	 * data-texto-placeholder dentro de un elemento (por defecto, toda la página).
	 *
	 * @param {(Document|HTMLElement)} [raiz=document] Elemento desde el que buscar.
	 * @returns {void}
	 */
	aplicar(raiz = document) {
		document.documentElement.lang = this.lang.toLowerCase();
		raiz.querySelectorAll('[data-texto]').forEach((el) => {
			if (el.dataset.texto !== '') {
				el.textContent = this.traducir(el.dataset.texto, el.dataset.error === '1');
			}
		});
		raiz.querySelectorAll('[data-texto-title]').forEach((el) => {
			const texto = this.traducir(el.dataset.textoTitle);
			el.title = texto;
			if (el.tagName === 'IMG') {
				el.alt = texto;
			}
		});
		raiz.querySelectorAll('[data-texto-placeholder]').forEach((el) => {
			el.placeholder = this.traducir(el.dataset.textoPlaceholder);
		});
	}
}
