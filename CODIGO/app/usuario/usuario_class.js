/**
 * Clase de la entidad usuario.
 *
 * @file usuario_class.js
 */

/**
 * Entidad usuario. Toda la gestión sale de su estructura (AbstractEntidad); esta clase solo
 * personaliza lo que la estructura no puede expresar:
 * - dni es clave foránea a persona e id_rol es clave foránea a rol: en los formularios se
 *   muestran como selects con las tuplas del back y en la tabla como 'id - nombre';
 * - la validación personalizada del DNI.
 *
 * La estructura no se modifica (dni e id_rol siguen siendo inputs): se sobrescriben iniciar,
 * ajustarFormulario y mostrarValorTabla usando las utilidades de AbstractEntidad
 * (cargarTuplas, campoComoSelect y textoRelacionado), así que el resto del comportamiento
 * general sigue siendo el mismo.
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
		/**
		 * Claves foráneas: atributo → entidad relacionada y atributos de texto que se muestran.
		 *
		 * @type {Object<string, {entidad: string, texto: (string|string[])}>}
		 */
		this.clavesForaneas = {
			dni: { entidad: 'persona', texto: ['nombre_persona', 'apellidos_persona'] },
			id_rol: { entidad: 'rol', texto: 'rol_name' },
		};
	}

	/**
	 * Carga las tuplas de persona y rol y después inicia la entidad como la clase general.
	 *
	 * @returns {Promise<void>}
	 */
	async iniciar() {
		for (const atributo in this.clavesForaneas) {
			await this.cargarTuplas(this.clavesForaneas[atributo].entidad, true);
		}
		await super.iniciar();
	}

	/**
	 * Formato de la tabla: dni e id_rol se muestran como 'id - nombre'.
	 * El resto de atributos se muestran como en la clase general.
	 *
	 * @param {string} atributo Nombre del atributo.
	 * @param {*} valor Valor recibido del back.
	 * @returns {(string|Node)} Texto o elemento a mostrar.
	 */
	mostrarValorTabla(atributo, valor) {
		const fk = this.clavesForaneas[atributo];
		if (fk) {
			return this.textoRelacionado(atributo, valor, this.tuplasRelacionadas[fk.entidad] || [], fk.texto);
		}
		return super.mostrarValorTabla(atributo, valor);
	}

	/**
	 * Cambia los inputs de dni e id_rol que crea la clase general por selects con las tuplas de
	 * persona y rol (campoComoSelect mantiene valor, bloqueo y validación).
	 *
	 * @param {string} accion Acción del formulario.
	 * @param {(Object|null)} tupla Tupla con la que se rellenó el formulario.
	 * @returns {void}
	 */
	ajustarFormulario(accion, tupla) {
		for (const atributo in this.clavesForaneas) {
			const fk = this.clavesForaneas[atributo];
			this.campoComoSelect(atributo, this.tuplasRelacionadas[fk.entidad] || [], fk.texto, accion);
		}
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
