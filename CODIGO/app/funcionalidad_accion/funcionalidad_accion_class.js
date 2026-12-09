/**
 * Clase de la entidad funcionalidad_accion.
 *
 * @file funcionalidad_accion_class.js
 */

/**
 * Entidad funcionalidad_accion (relación entre funcionalidad y acción).
 *
 * En lugar de la tabla de datos muestra, directamente en la pantalla de gestión, una matriz
 * de checkboxes funcionalidades × acciones: cada casilla marcada es una relación existente.
 * Al marcar una casilla se hace ADD de la relación y al desmarcarla, DELETE.
 *
 * Se personaliza sobrescribiendo createTable y usando las utilidades de AbstractEntidad
 * (cargarTuplas, valorClave, peticionDatos) y de Dom (crearMatrizCheckboxes).
 * Los botones ADD y SEARCH y el selector de columnas no se usan en esta vista.
 *
 * @class
 * @extends AbstractEntidad
 */
class funcionalidad_accion extends AbstractEntidad {

	/**
	 * Crea la entidad funcionalidad_accion.
	 *
	 * @param {Object} estructura Estructura de funcionalidad_accion.
	 * @param {Idioma} idioma Gestor de idiomas de la aplicación.
	 */
	constructor(estructura, idioma) {
		super(estructura, idioma);
		this.accionesCabecera = [];
		this.selectorColumnas = false;
		/**
		 * Relaciones existentes como 'idfuncionalidad-idaccion'.
		 *
		 * @type {Set<string>}
		 */
		this.relaciones = new Set();
	}

	/**
	 * Devuelve la clave 'idfuncionalidad-idaccion' de una tupla de la relación.
	 *
	 * @param {Object} tupla Tupla de funcionalidad_accion.
	 * @returns {string} Clave de la relación.
	 */
	claveRelacion(tupla) {
		return this.valorClave('id_funcionalidad', tupla.id_funcionalidad) + '-' + this.valorClave('id_accion', tupla.id_accion);
	}

	/**
	 * Sustituye la tabla de datos por la matriz funcionalidades × acciones. Carga del back las
	 * funcionalidades y las acciones, y marca las casillas de las relaciones recibidas.
	 *
	 * @param {Array<Object>} datos Tuplas de funcionalidad_accion (vacío si no hay ninguna).
	 * @returns {Promise<HTMLTableElement>} Tabla de la matriz.
	 */
	async createTable(datos) {
		const funcionalidades = await this.cargarTuplas('funcionalidad', true);
		const acciones = await this.cargarTuplas('accion', true);
		this.relaciones = new Set(datos.map((t) => this.claveRelacion(t)));

		const contenedor = document.getElementById('IU_manage_table');
		contenedor.innerHTML = '';
		contenedor.append(
			this.dom.crearElemento('p', { class: 'ayuda_matriz' }, 'text_matriz_ayuda_funcionalidad_accion'),
			this.dom.crearElemento('div', { id: 'contenedor_matriz' })
		);
		const tabla = this.dom.crearMatrizCheckboxes('contenedor_matriz', funcionalidades, acciones, {
			campoFila: 'id_funcionalidad',
			textoFila: 'nombre_funcionalidad',
			campoColumna: 'id_accion',
			textoColumna: 'nombre_accion',
			claveEsquina: 'text_matriz_esquina_funcionalidad_accion',
			estaMarcada: (idf, ida) => this.relaciones.has(idf + '-' + ida),
			alCambiar: (casilla, idf, ida) => this.cambiarRelacion(casilla, idf, ida),
		});
		this.idioma.aplicar();
		return tabla;
	}

	/**
	 * Se ejecuta al marcar o desmarcar una casilla: hace ADD o DELETE de la relación en el back.
	 * Mientras espera la respuesta la casilla queda bloqueada. Si el back da error, la casilla
	 * vuelve a su estado anterior y se muestra el error en el modal.
	 *
	 * @param {HTMLInputElement} casilla Checkbox que ha cambiado.
	 * @param {string} idfuncionalidad Id de la funcionalidad (fila).
	 * @param {string} idaccion Id de la acción (columna).
	 * @returns {Promise<Object>} Respuesta del back.
	 */
	async cambiarRelacion(casilla, idfuncionalidad, idaccion) {
		const accion = casilla.checked ? 'ADD' : 'DELETE';
		const clave = idfuncionalidad + '-' + idaccion;
		casilla.disabled = true;
		const respuesta = await this.peticionDatos(accion, { id_funcionalidad: idfuncionalidad, id_accion: idaccion });
		casilla.disabled = false;
		if (respuesta && respuesta.ok) {
			if (accion === 'ADD') {
				this.relaciones.add(clave);
			}
			else {
				this.relaciones.delete(clave);
			}
		}
		else {
			casilla.checked = !casilla.checked;
			this.dom.abrirModalError(respuesta ? respuesta.code : 'ERROR_CONEXION_BACK');
			this.idioma.aplicar();
		}
		return respuesta;
	}
}
