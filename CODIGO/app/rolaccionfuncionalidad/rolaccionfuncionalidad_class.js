/**
 * Clase de la entidad rolaccionfuncionalidad.
 *
 * @file rolaccionfuncionalidad_class.js
 */

/**
 * Entidad rolaccionfuncionalidad (permisos: qué acciones de cada funcionalidad puede hacer
 * cada rol).
 *
 * En lugar de la tabla de datos muestra, directamente en la pantalla de gestión, un select de
 * rol y, para el rol elegido, una matriz de checkboxes funcionalidades × acciones. Solo se
 * pueden marcar los pares que existen en funcionalidad_accion. Al marcar una casilla se hace
 * ADD del permiso y al desmarcarla, DELETE.
 *
 * Se personaliza sobrescribiendo createTable y usando las utilidades de AbstractEntidad
 * (cargarTuplas, valorClave, peticionDatos) y de Dom (crearSelectTuplas, crearMatrizCheckboxes).
 * Los botones ADD y SEARCH y el selector de columnas no se usan en esta vista.
 *
 * @class
 * @extends AbstractEntidad
 */
class rolaccionfuncionalidad extends AbstractEntidad {

	/**
	 * Crea la entidad rolaccionfuncionalidad.
	 *
	 * @param {Object} estructura Estructura de rolaccionfuncionalidad.
	 * @param {Idioma} idioma Gestor de idiomas de la aplicación.
	 */
	constructor(estructura, idioma) {
		super(estructura, idioma);
		this.accionesCabecera = [];
		this.selectorColumnas = false;
		/**
		 * Rol elegido en el select (se mantiene al recargar).
		 *
		 * @type {string}
		 */
		this.rolSeleccionado = '';
		/**
		 * Permisos existentes como 'idrol-idfuncionalidad-idaccion'.
		 *
		 * @type {Set<string>}
		 */
		this.permisos = new Set();
		/**
		 * Pares posibles (de funcionalidad_accion) como 'idfuncionalidad-idaccion'.
		 *
		 * @type {Set<string>}
		 */
		this.posibles = new Set();
	}

	/**
	 * Sustituye la tabla de datos por el select de rol y la matriz de permisos. Carga del back
	 * los roles, las funcionalidades, las acciones y los pares de funcionalidad_accion.
	 *
	 * @param {Array<Object>} datos Tuplas de rolaccionfuncionalidad (vacío si no hay ninguna).
	 * @returns {Promise<void>}
	 */
	async createTable(datos) {
		const roles = await this.cargarTuplas('rol', true);
		const funcionalidades = await this.cargarTuplas('funcionalidad', true);
		const acciones = await this.cargarTuplas('accion', true);
		const pares = await this.cargarTuplas('funcionalidad_accion', true);

		this.posibles = new Set(pares.map((t) =>
			this.valorClave('id_funcionalidad', t.id_funcionalidad) + '-' + this.valorClave('id_accion', t.id_accion)));
		this.permisos = new Set(datos.map((t) =>
			this.valorClave('id_rol', t.id_rol) + '-' + this.valorClave('id_funcionalidad', t.id_funcionalidad)
			+ '-' + this.valorClave('id_accion', t.id_accion)));

		const contenedor = document.getElementById('IU_manage_table');
		contenedor.innerHTML = '';
		const select = this.dom.crearSelectTuplas('matriz_id_rol', roles, 'id_rol', 'rol_name', true);
		select.value = this.rolSeleccionado;
		select.addEventListener('change', () => {
			this.rolSeleccionado = select.value;
			this.pintarMatriz(funcionalidades, acciones);
		});
		contenedor.append(
			this.dom.crearElemento('p', { class: 'ayuda_matriz' }, 'text_matriz_ayuda_rolaccionfuncionalidad'),
			this.dom.crearElemento('label', { for: 'matriz_id_rol', class: 'label_matriz' }, 'id_rol'),
			select,
			this.dom.crearElemento('div', { id: 'contenedor_matriz' })
		);
		this.pintarMatriz(funcionalidades, acciones);
	}

	/**
	 * Dibuja la matriz funcionalidades × acciones del rol elegido. Si no hay rol elegido
	 * muestra un aviso para que se elija uno.
	 *
	 * @param {Array<Object>} funcionalidades Tuplas de funcionalidad (filas).
	 * @param {Array<Object>} acciones Tuplas de accion (columnas).
	 * @returns {void}
	 */
	pintarMatriz(funcionalidades, acciones) {
		const idrol = this.rolSeleccionado;
		if (idrol === '') {
			const contenedor = document.getElementById('contenedor_matriz');
			contenedor.innerHTML = '';
			contenedor.append(this.dom.crearElemento('p', { class: 'mensaje_tabla' }, 'text_matriz_sin_rol'));
		}
		else {
			this.dom.crearMatrizCheckboxes('contenedor_matriz', funcionalidades, acciones, {
				campoFila: 'id_funcionalidad',
				textoFila: 'nombre_funcionalidad',
				campoColumna: 'id_accion',
				textoColumna: 'nombre_accion',
				claveEsquina: 'text_matriz_esquina_funcionalidad_accion',
				esPosible: (idf, ida) => this.posibles.has(idf + '-' + ida),
				estaMarcada: (idf, ida) => this.permisos.has(idrol + '-' + idf + '-' + ida),
				alCambiar: (casilla, idf, ida) => this.cambiarPermiso(casilla, idrol, idf, ida),
			});
		}
		this.idioma.aplicar();
	}

	/**
	 * Se ejecuta al marcar o desmarcar una casilla: hace ADD o DELETE del permiso en el back.
	 * Mientras espera la respuesta la casilla queda bloqueada. Si el back da error, la casilla
	 * vuelve a su estado anterior y se muestra el error en el modal.
	 *
	 * @param {HTMLInputElement} casilla Checkbox que ha cambiado.
	 * @param {string} idrol Id del rol elegido.
	 * @param {string} idfuncionalidad Id de la funcionalidad (fila).
	 * @param {string} idaccion Id de la acción (columna).
	 * @returns {Promise<Object>} Respuesta del back.
	 */
	async cambiarPermiso(casilla, idrol, idfuncionalidad, idaccion) {
		const accion = casilla.checked ? 'ADD' : 'DELETE';
		const clave = idrol + '-' + idfuncionalidad + '-' + idaccion;
		casilla.disabled = true;
		const respuesta = await this.peticionDatos(accion, { id_rol: idrol, id_funcionalidad: idfuncionalidad, id_accion: idaccion });
		casilla.disabled = false;
		if (respuesta && respuesta.ok) {
			if (accion === 'ADD') {
				this.permisos.add(clave);
			}
			else {
				this.permisos.delete(clave);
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
