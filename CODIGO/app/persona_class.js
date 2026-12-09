/**
 * Clase de la entidad persona.
 *
 * @file persona_class.js
 */

/**
 * Entidad persona. Toda la gestión sale de su estructura (AbstractEntidad); esta clase solo
 * añade lo que no se puede expresar en la estructura:
 * - validaciones personalizadas (specialized_test_ATRIBUTO) del DNI, la fecha y el teléfono;
 * - el enlace a la foto y el formato dd/mm/aaaa de la fecha en tabla y formularios;
 * - ocultar foto_persona en el alta (su nombre lo pone el back al subir nuevo_foto_persona).
 *
 * @class
 * @extends AbstractEntidad
 */
class persona extends AbstractEntidad {

	/**
	 * Crea la entidad persona.
	 *
	 * @param {Object} estructura Estructura de persona.
	 * @param {Idioma} idioma Gestor de idiomas de la aplicación.
	 */
	constructor(estructura, idioma) {
		super(estructura, idioma);
		/**
		 * Dirección donde el back guarda las fotos.
		 *
		 * @type {string}
		 */
		this.urlficheros = 'http://193.147.87.202/ET2/filesuploaded/files_foto_persona/';
	}

	// ------------------------------------------------------------------ validaciones personalizadas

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

	/**
	 * Validación personalizada de la fecha de nacimiento (dd/mm/aaaa).
	 * En ADD y EDIT la fecha debe existir y no ser posterior a hoy. En SEARCH se permite
	 * buscar por un fragmento; solo si se escribe la fecha completa se comprueba que exista.
	 *
	 * @param {string} valor Fecha escrita.
	 * @param {string} accion Acción.
	 * @returns {boolean} true si es válida.
	 */
	specialized_test_fechaNacimiento_persona(valor, accion) {
		const completa = /^([0-9]{2})\/([0-9]{2})\/([0-9]{4})$/.exec(valor);
		if (accion === 'SEARCH' && !completa) {
			return true;
		}
		if (!completa) {
			return false;
		}
		const dia = parseInt(completa[1], 10);
		const mes = parseInt(completa[2], 10);
		const anio = parseInt(completa[3], 10);
		const fecha = new Date(anio, mes - 1, dia);
		const existe = fecha.getFullYear() === anio && fecha.getMonth() === mes - 1 && fecha.getDate() === dia;
		if (accion === 'SEARCH') {
			return existe;
		}
		return existe && fecha <= new Date();
	}

	/**
	 * Validación personalizada del teléfono: debe empezar por 6, 7, 8 o 9.
	 *
	 * @param {string} valor Teléfono.
	 * @returns {boolean} true si el prefijo es válido.
	 */
	specialized_test_telefono_persona(valor) {
		return /^[6-9]/.test(valor);
	}

	// ------------------------------------------------------------------ formato

	/**
	 * Convierte una fecha aaaa-mm-dd (formato del back) a dd/mm/aaaa.
	 * Si no tiene ese formato la devuelve igual.
	 *
	 * @param {string} fecha Fecha a convertir.
	 * @returns {string} Fecha en formato dd/mm/aaaa.
	 */
	cambiarFormatoFecha(fecha) {
		const partes = /^([0-9]{4})-([0-9]{2})-([0-9]{2})/.exec(String(fecha || ''));
		return partes ? partes[3] + '/' + partes[2] + '/' + partes[1] : String(fecha || '');
	}

	/**
	 * Crea un enlace a una foto guardada en el back.
	 *
	 * @param {string} nombre Nombre del fichero.
	 * @returns {HTMLAnchorElement} Enlace que abre la foto en otra pestaña.
	 */
	enlaceFoto(nombre) {
		const enlace = this.dom.crearElemento('a', {
			href: this.urlficheros + encodeURIComponent(nombre),
			target: '_blank',
			id: 'link_foto_persona',
		});
		enlace.textContent = nombre;
		return enlace;
	}

	/**
	 * Formato de la tabla: la foto como enlace y la fecha como dd/mm/aaaa.
	 *
	 * @param {string} atributo Nombre del atributo.
	 * @param {*} valor Valor recibido del back.
	 * @returns {(string|Node)} Texto o elemento a mostrar.
	 */
	mostrarValorTabla(atributo, valor) {
		if (atributo === 'foto_persona' && valor) {
			return this.enlaceFoto(valor);
		}
		if (atributo === 'fechaNacimiento_persona') {
			return this.cambiarFormatoFecha(valor);
		}
		return super.mostrarValorTabla(atributo, valor);
	}

	/**
	 * Ajusta el formulario de persona después de crearlo:
	 * - ADD: oculta foto_persona;
	 * - EDIT: foto_persona en solo lectura;
	 * - EDIT, DELETE y SHOWCURRENT: fecha en dd/mm/aaaa y enlace a la foto actual.
	 *
	 * @param {string} accion Acción del formulario.
	 * @param {(Object|null)} tupla Tupla con la que se rellenó el formulario.
	 * @returns {void}
	 */
	ajustarFormulario(accion, tupla) {
		if (accion === 'ADD') {
			this.dom.ocultar('div_foto_persona');
			return;
		}
		if (accion === 'EDIT') {
			this.dom.bloquearCampo('foto_persona', this.def('foto_persona'));
		}
		if (tupla) {
			const fecha = document.getElementById('fechaNacimiento_persona');
			if (fecha) {
				fecha.value = this.cambiarFormatoFecha(tupla.fechaNacimiento_persona);
			}
			const div = document.getElementById('div_foto_persona');
			if (div && tupla.foto_persona) {
				div.insertBefore(this.enlaceFoto(tupla.foto_persona), document.getElementById('error_foto_persona'));
			}
		}
	}
}
