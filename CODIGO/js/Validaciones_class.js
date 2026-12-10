/**
 * Validaciones generales (funciones atómicas).
 *
 * @file Validaciones_class.js
 */

/**
 * Funciones atómicas de validación que puede usar cualquier entidad desde su estructura
 * (rules.validations.ACCION). Trabajan sobre valores, no sobre el DOM, así que sirven
 * para cualquier tipo de campo.
 *
 * @class
 */
class Validaciones {

	/**
	 * Crea el objeto de validaciones.
	 */
	constructor() {
	}

	/**
	 * Comprueba que el valor tiene al menos el tamaño indicado.
	 *
	 * @param {string} valor Valor del campo.
	 * @param {number} tamano Tamaño mínimo.
	 * @returns {boolean} true si lo cumple.
	 */
	min_size(valor, tamano) {
		return String(valor).length >= tamano;
	}

	/**
	 * Comprueba que el valor no supera el tamaño indicado.
	 *
	 * @param {string} valor Valor del campo.
	 * @param {number} tamano Tamaño máximo.
	 * @returns {boolean} true si lo cumple.
	 */
	max_size(valor, tamano) {
		return String(valor).length <= tamano;
	}

	/**
	 * Comprueba que el valor cumple una expresión regular.
	 *
	 * @param {string} valor Valor del campo.
	 * @param {string} expresion Expresión regular.
	 * @returns {boolean} true si la cumple.
	 */
	exp_reg(valor, expresion) {
		return new RegExp(expresion).test(String(valor));
	}

	/**
	 * Comprueba que se ha seleccionado al menos un fichero.
	 *
	 * @param {File[]} ficheros Ficheros seleccionados.
	 * @returns {boolean} true si hay algún fichero.
	 */
	exist_file(ficheros) {
		return ficheros.length > 0;
	}

	/**
	 * Comprueba que ningún fichero supera el tamaño máximo (config.max_size_file, en bytes).
	 *
	 * @param {File[]} ficheros Ficheros seleccionados.
	 * @param {Object} config Propiedades del fichero definidas en la estructura.
	 * @param {number} config.max_size_file Tamaño máximo en bytes.
	 * @returns {boolean} true si todos lo cumplen.
	 */
	max_size_file(ficheros, config) {
		return ficheros.every((f) => f.size <= config.max_size_file);
	}

	/**
	 * Comprueba que todos los ficheros tienen un tipo MIME permitido (config.type_file).
	 * image/jpg se trata igual que image/jpeg, que es el tipo que da el navegador.
	 *
	 * @param {File[]} ficheros Ficheros seleccionados.
	 * @param {Object} config Propiedades del fichero definidas en la estructura.
	 * @param {(string|string[])} config.type_file Tipo o lista de tipos permitidos.
	 * @returns {boolean} true si todos lo cumplen.
	 */
	type_file(ficheros, config) {
		const normalizar = (tipo) => String(tipo).toLowerCase().replace('image/jpg', 'image/jpeg');
		const permitidos = [].concat(config.type_file).map(normalizar);
		return ficheros.every((f) => permitidos.includes(normalizar(f.type)));
	}

	/**
	 * Comprueba que el nombre de todos los ficheros cumple una expresión regular (config.format_name_file).
	 *
	 * @param {File[]} ficheros Ficheros seleccionados.
	 * @param {Object} config Propiedades del fichero definidas en la estructura.
	 * @param {string} config.format_name_file Expresión regular del nombre.
	 * @returns {boolean} true si todos la cumplen.
	 */
	format_name_file(ficheros, config) {
		const expresion = new RegExp(config.format_name_file);
		return ficheros.every((f) => expresion.test(f.name));
	}

	/**
	 * Indica si una regla trabaja sobre ficheros.
	 *
	 * @param {string} regla Nombre de la regla.
	 * @returns {boolean} true si es una regla de ficheros.
	 */
	esReglaFichero(regla) {
		return ['exist_file', 'max_size_file', 'type_file', 'format_name_file'].includes(regla);
	}

	/**
	 * Separa los parámetros de una regla de la estructura en su parámetro y su código de error.
	 * El código de error es el último elemento si es un texto. En las reglas de fichero
	 * (max_size_file, type_file, format_name_file) el parámetro es la unión de los objetos.
	 * Si la regla no trae código de error (p.e. [11]), se genera ATRIBUTO_REGLA_ko.
	 *
	 * @param {string} regla Nombre de la regla.
	 * @param {Array} definicion Array de la regla en la estructura, p.e. [8, 'dni_min_size_ko'].
	 * @param {string} [atributo=''] Atributo al que pertenece la regla (para generar el código).
	 * @returns {{parametro: *, codigo: string}} Parámetro de la regla y código de error.
	 */
	leerRegla(regla, definicion, atributo = '') {
		const lista = [].concat(definicion);
		const tieneCodigo = lista.length > 1 && typeof lista[lista.length - 1] === 'string';
		const codigo = tieneCodigo ? lista[lista.length - 1] : (atributo ? atributo + '_' : '') + regla + '_ko';
		const parametros = tieneCodigo ? lista.slice(0, -1) : lista;
		if (['max_size_file', 'type_file', 'format_name_file'].includes(regla)) {
			return { parametro: Object.assign({}, ...parametros.filter((p) => p && typeof p === 'object')), codigo: codigo };
		}
		return { parametro: parametros[0], codigo: codigo };
	}

	/**
	 * Ejecuta una regla general sobre un valor o unos ficheros.
	 * Las reglas desconocidas se ignoran (se avisa por consola) para no bloquear el formulario.
	 *
	 * @param {string} regla Nombre de la regla (min_size, max_size, exp_reg, exist_file...).
	 * @param {*} parametro Parámetro de la regla.
	 * @param {string} valor Valor del campo.
	 * @param {File[]} ficheros Ficheros seleccionados (vacío si no es un campo de fichero).
	 * @returns {boolean} true si se cumple la regla.
	 */
	ejecutar(regla, parametro, valor, ficheros) {
		if (!Validaciones.REGLAS.includes(regla)) {
			console.warn('Regla de validación desconocida: ' + regla);
			return true;
		}
		if (this.esReglaFichero(regla)) {
			return this[regla](ficheros, parametro);
		}
		return this[regla](valor, parametro);
	}
}

/**
 * Reglas generales que se pueden usar en la estructura.
 *
 * @type {string[]}
 */
Validaciones.REGLAS = ['min_size', 'max_size', 'exp_reg', 'exist_file', 'max_size_file', 'type_file', 'format_name_file'];