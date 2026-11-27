/**
 * Clase de la entidad rolaccionfuncionalidad.
 *
 * @file rolaccionfuncionalidad_Class.js
 */

/**
 * Entidad rolaccionfuncionalidad: interfaz de gestión (tabla, formularios ADD, EDIT, DELETE, SHOWCURRENT, SEARCH),
 * validaciones de campo y de submit por acción y formato especial de atributos en la tabla.
 *
 * @class
 * @extends AbstractEntidad
 */
class rolaccionfuncionalidad extends AbstractEntidad{

	/**
	 * Crea la entidad rolaccionfuncionalidad: nombre, columnas a mostrar, atributos con formato especial
	 * y clases de apoyo (dom, validaciones y acceso al back).
	 * Fuera del modo test muestra la gestión de la entidad, carga el formulario y hace un SEARCH inicial.
	 *
	 * @param {string|null} [esTest=null] 'test' para crearla en modo pruebas sin tocar la interfaz.
	 */
	constructor(esTest=null){

		super();

		this.nombreentidad = 'rolaccionfuncionalidad';
		this.columnasamostrar = ['id_funcionalidad','id_accion','id_rol'];
		
		this.mostrarespecial = ['id_funcionalidad','id_accion','id_rol'];

		this.dom = new entity_dom_fields();
		this.validations = new entity_validations();
		this.access_functions = new ExternalAccess();

		if (esTest == 'test'){}
		else{
			
			this.dom.show_element('IU_manage_entity');
			this.dom.assign_property_value('text_title_page','class','text_titulo_page_'+this.nombreentidad);

			
			this.dom.colocar_contenido('contenedor_IU_form', this.manual_form_creation());

			
			this.SEARCH();
		}

	}

	
	/**
	 * Devuelve el HTML del formulario form_iu de rolaccionfuncionalidad:
	 * por cada atributo, un label, el campo y un span/a para el mensaje de error.
	 *
	 * @returns {string} HTML del formulario.
	 */
	manual_form_creation(){
		var form_content = `
			<form id='form_iu' action="" method="POST" enctype="multipart/form-data" onsubmit="" class='formulario'>

				<label id="label_id_funcionalidad" class="label_id_funcionalidad">Funcionalidad</label>
				<select id='id_funcionalidad' name='id_funcionalidad'></select>
				<span id="span_error_id_funcionalidad"><a id="error_id_funcionalidad"></a></span>
				<br>

				<label id="label_id_accion" class="label_id_accion">Acción</label>
				<select id='id_accion' name='id_accion'></select>
				<span id="span_error_id_accion"><a id="error_id_accion"></a></span>
				<br>

				<label id="label_id_rol" class="label_id_rol">Rol</label>
				<select id='id_rol' name='id_rol'></select>
				<span id="span_error_id_rol"><a id="error_id_rol"></a></span>
				<br>

			</form>
		`;
		return form_content;
	}

	

	/**
	 * Validación del campo id_funcionalidad para la acción SEARCH.
	 * Comprueba, en este orden: tamaño máximo 11 y formato `^[0-9]*$`.
	 * Marca el campo con error (y su código) o con éxito en el formulario.
	 *
	 * @returns {(boolean|string)} true si el valor es correcto o el código de error de la primera comprobación que falla.
	 */
	SEARCH_id_funcionalidad_validation(){
		if (!(this.validations.max_size('id_funcionalidad',11))){
			this.dom.mostrar_error_campo('id_funcionalidad','id_funcionalidad_max_size_ko');
			return "id_funcionalidad_max_size_ko";
		}
		if (!(this.validations.format('id_funcionalidad','^[0-9]*$'))){
			this.dom.mostrar_error_campo('id_funcionalidad','id_funcionalidad_format_ko');
			return "id_funcionalidad_format_ko";
		}
		this.dom.mostrar_exito_campo('id_funcionalidad');
		return true;
	}

	/**
	 * Validación del campo id_accion para la acción SEARCH.
	 * Comprueba, en este orden: tamaño máximo 11 y formato `^[0-9]*$`.
	 * Marca el campo con error (y su código) o con éxito en el formulario.
	 *
	 * @returns {(boolean|string)} true si el valor es correcto o el código de error de la primera comprobación que falla.
	 */
	SEARCH_id_accion_validation(){
		if (!(this.validations.max_size('id_accion',11))){
			this.dom.mostrar_error_campo('id_accion','id_accion_max_size_ko');
			return "id_accion_max_size_ko";
		}
		if (!(this.validations.format('id_accion','^[0-9]*$'))){
			this.dom.mostrar_error_campo('id_accion','id_accion_format_ko');
			return "id_accion_format_ko";
		}
		this.dom.mostrar_exito_campo('id_accion');
		return true;
	}

	/**
	 * Validación del campo id_rol para la acción SEARCH.
	 * Comprueba, en este orden: tamaño máximo 11 y formato `^[0-9]*$`.
	 * Marca el campo con error (y su código) o con éxito en el formulario.
	 *
	 * @returns {(boolean|string)} true si el valor es correcto o el código de error de la primera comprobación que falla.
	 */
	SEARCH_id_rol_validation(){
		if (!(this.validations.max_size('id_rol',11))){
			this.dom.mostrar_error_campo('id_rol','id_rol_max_size_ko');
			return "id_rol_max_size_ko";
		}
		if (!(this.validations.format('id_rol','^[0-9]*$'))){
			this.dom.mostrar_error_campo('id_rol','id_rol_format_ko');
			return "id_rol_format_ko";
		}
		this.dom.mostrar_exito_campo('id_rol');
		return true;
	}

	/**
	 * Validación de submit para la acción SEARCH de rolaccionfuncionalidad.
	 * Ejecuta la validación de cada campo (id_funcionalidad, id_accion, id_rol) y resume el resultado.
	 *
	 * @returns {(boolean|Object)} true si todos los campos son correctos; si no, objeto campo → resultado (true o código de error).
	 */
	SEARCH_submit_rolaccionfuncionalidad(){
		var set_result = {};
		set_result.id_funcionalidad = this.SEARCH_id_funcionalidad_validation();
		set_result.id_accion = this.SEARCH_id_accion_validation();
		set_result.id_rol = this.SEARCH_id_rol_validation();
		return this.resultado_submit(set_result);
	}

	
	/**
	 * Resume el resultado de las validaciones de campo de un submit.
	 *
	 * @param {Object} set_result Objeto campo → resultado de su validación (true o código de error).
	 * @returns {(boolean|Object)} true si todos los resultados son true; si no, el propio set_result.
	 */
	resultado_submit(set_result){
		for (var campo in set_result){
			if (set_result[campo] !== true){
				return set_result;
			}
		}
		return true;
	}

	

	
	/**
	 * Rellena un select con las tuplas de otra entidad del back.
	 *
	 * @param {string} idselect Id del select; también es el atributo que se usa como valor.
	 * @param {string} entidadback Nombre de la entidad en el back.
	 * @param {string} campotexto Atributo que se muestra junto al id.
	 * @param {(string|number)} [valorseleccionado=''] Valor que debe quedar seleccionado.
	 * @param {boolean} [solovalor=false] Si es true, deja solo la opción con valorseleccionado.
	 * @returns {void}
	 */
	cargar_select(idselect, entidadback, campotexto, valorseleccionado='', solovalor=false){
		this.access_functions.peticionBackGeneral('', entidadback, 'SEARCH')
		.then((respuesta) => {
			if (respuesta['code'] == 'RECORDSET_DATOS'){
				var tuplas = respuesta['resource'];
				if (solovalor){
					tuplas = tuplas.filter(t => String(t[idselect]) == String(valorseleccionado));
				}
				if (tuplas.length > 0){
					this.dom.rellenarselect(idselect, tuplas, idselect, campotexto, valorseleccionado, !solovalor);
				}
			}
		});
	}

	
	/**
	 * Rellena los selects de las claves con el único valor de la tupla y su nombre.
	 * Se usa en DELETE y SHOWCURRENT, donde las claves no se pueden cambiar.
	 *
	 * @param {Object} fila Datos de la tupla seleccionada en la tabla (atributo → valor).
	 * @returns {void}
	 */
	fijar_claves(fila){
		this.dom.rellenarselect('id_funcionalidad', [{id_funcionalidad: fila.id_funcionalidad, nombre_funcionalidad: ''}], 'id_funcionalidad', 'nombre_funcionalidad', fila.id_funcionalidad, false);
		this.dom.rellenarselect('id_accion', [{id_accion: fila.id_accion, nombre_accion: ''}], 'id_accion', 'nombre_accion', fila.id_accion, false);
		this.cargar_select('id_funcionalidad', 'funcionalidad', 'nombre_funcionalidad', fila.id_funcionalidad, true);
		this.cargar_select('id_accion', 'accion', 'nombre_accion', fila.id_accion, true);
		this.dom.rellenarselect('id_rol', [{id_rol: fila.id_rol, rol_name: ''}], 'id_rol', 'rol_name', fila.id_rol, false);
		this.cargar_select('id_rol', 'rol', 'rol_name', fila.id_rol, true);
	}

	/**
	 * Rellena los selects del formulario de búsqueda con los valores de las entidades fuertes
	 * que aparecen en alguna tupla de la relación.
	 *
	 * @param {Array<Array<string>>} claves Lista de [id del select, entidad del back, atributo de texto].
	 * @returns {void}
	 */
	cargar_selects_busqueda(claves){
		var peticiondebil = this.access_functions.peticionBackGeneral('', this.nombreentidad, 'SEARCH');
		var peticionesfuertes = claves.map(c => this.access_functions.peticionBackGeneral('', c[1], 'SEARCH'));

		Promise.all([peticiondebil].concat(peticionesfuertes))
		.then((respuestas) => {
			var respuestadebil = respuestas[0];
			var hayfiltro = (respuestadebil['code'] == 'RECORDSET_DATOS') || (respuestadebil['code'] == 'RECORDSET_VACIO');
			var tuplasdebil = (respuestadebil['code'] == 'RECORDSET_DATOS') ? respuestadebil['resource'] : [];

			for (var i=0;i<claves.length;i++){
				var idselect = claves[i][0];
				var campotexto = claves[i][2];
				var respuestafuerte = respuestas[i+1];
				if (respuestafuerte['code'] != 'RECORDSET_DATOS'){ continue; }

				var tuplas = respuestafuerte['resource'];
				if (hayfiltro){
					var existentes = tuplasdebil.map(t => String(this.dom.valor_clave(idselect, t[idselect])));
					tuplas = tuplas.filter(t => existentes.includes(String(t[idselect])));
				}
				this.dom.rellenarselect(idselect, tuplas, idselect, campotexto);
			}
		});
	}

	

	
	/**
	 * Crea la tabla de datos igual que AbstractEntidad y elimina la columna EDIT:
	 * una relación no se edita, solo se añade o se borra.
	 *
	 * @param {Array<Object>} datos Tuplas devueltas por el back.
	 * @param {Array<string>} mostrarespecial Atributos con formato especial.
	 * @returns {void}
	 */
	crearTablaDatos(datos, mostrarespecial){
		super.crearTablaDatos(datos, mostrarespecial);
		this.dom.quitar_columna_tabla('IU_manage_table', 'EDIT');
	}

	
	/**
	 * Crea y muestra el formulario de alta (ADD) de rolaccionfuncionalidad con sus validaciones de campo y de submit.
	 * En lugar de un formulario muestra un select de rol y, al elegirlo, una matriz de checkboxes
	 * funcionalidad × acción (pintar_matriz). Al cambiar una casilla se hace ADD o DELETE (cambiar_permiso).
	 *
	 * @returns {void}
	 */
	createForm_ADD(){
		this.dom.assign_property_value('class_contenido_titulo_form','class','text_contenido_titulo_form_rolaccionfuncionalidad_ADD');
		this.dom.colocar_contenido('contenedor_IU_form', `
			<p class="text_matriz_ayuda_rolaccionfuncionalidad"></p>
			<label id="label_matriz_id_rol" class="label_id_rol">Rol</label>
			<select id="matriz_id_rol" onchange="entidad.pintar_matriz();"></select>
			<br><br>
			<div id="contenedor_matriz"><p class="text_matriz_sin_rol"></p></div>
		`);
		this.dom.show_element('Div_IU_form','block');

		Promise.all([
			this.access_functions.peticionBackGeneral('', 'rol', 'SEARCH'),
			this.access_functions.peticionBackGeneral('', 'funcionalidad', 'SEARCH'),
			this.access_functions.peticionBackGeneral('', 'accion', 'SEARCH'),
			this.access_functions.peticionBackGeneral('', 'funcionalidad_accion', 'SEARCH'),
			this.access_functions.peticionBackGeneral('', this.nombreentidad, 'SEARCH')
		])
		.then((respuestas) => {
			var datos = respuestas.map(r => (r['code'] == 'RECORDSET_DATOS') ? r['resource'] : []);
			this.matriz = {
				funcionalidades: datos[1],
				acciones: datos[2],
				
				posibles: datos[3].map(r =>
					this.dom.valor_clave('id_funcionalidad', r.id_funcionalidad)+'-'+this.dom.valor_clave('id_accion', r.id_accion)),
				
				permisos: datos[4].map(r =>
					this.dom.valor_clave('id_rol', r.id_rol)+'-'+this.dom.valor_clave('id_funcionalidad', r.id_funcionalidad)+'-'+this.dom.valor_clave('id_accion', r.id_accion))
			};
			this.dom.rellenarselect('matriz_id_rol', datos[0], 'id_rol', 'rol_name');
			setLang();
		});

		setLang();
	}

	
	/**
	 * Dibuja la matriz funcionalidad × acción para el rol elegido en matriz_id_rol.
	 * Solo habilita los pares que existen en funcionalidad_accion y marca los que ya tiene el rol.
	 *
	 * @returns {void}
	 */
	pintar_matriz(){
		var idrol = this.dom.valor_campo('matriz_id_rol');

		if ((idrol === '') || (this.matriz === undefined)){
			this.dom.colocar_contenido('contenedor_matriz', '<p class="text_matriz_sin_rol"></p>');
			setLang();
			return;
		}

		var m = this.matriz;
		this.dom.crear_matriz_checkboxes('contenedor_matriz', m.funcionalidades, m.acciones, {
			campofila: 'id_funcionalidad', textofila: 'nombre_funcionalidad',
			campocolumna: 'id_accion', textocolumna: 'nombre_accion',
			claseesquina: 'text_matriz_esquina_funcionalidad_accion',
			
			esposible: (idf, ida) => m.posibles.includes(String(idf)+'-'+String(ida)),
			estamarcada: (idf, ida) => m.permisos.includes(String(idrol)+'-'+String(idf)+'-'+String(ida)),
			funcioncambio: 'entidad.cambiar_permiso',
			extra: [idrol]
		});
	}

	
	/**
	 * Se ejecuta al marcar o desmarcar una casilla de la matriz: hace ADD o DELETE del permiso
	 * (rol, funcionalidad, acción) en el back y actualiza la lista local de permisos.
	 * Si el back da error, revierte la casilla y muestra el error en el modal.
	 *
	 * @param {HTMLInputElement} casilla Checkbox que ha cambiado.
	 * @param {string} idrol Id del rol seleccionado.
	 * @param {string} idfuncionalidad Id de la funcionalidad (fila).
	 * @param {string} idaccion Id de la acción (columna).
	 * @returns {void}
	 */
	cambiar_permiso(casilla, idrol, idfuncionalidad, idaccion){
		var accion = this.dom.casilla_marcada(casilla) ? 'ADD' : 'DELETE';
		var clave = idrol+'-'+idfuncionalidad+'-'+idaccion;
		this.dom.bloquear_casilla(casilla, true);

		this.access_functions.peticionBackGeneral('', this.nombreentidad, accion,
			{id_funcionalidad: idfuncionalidad, id_accion: idaccion, id_rol: idrol})
		.then((respuesta) => {
			this.dom.bloquear_casilla(casilla, false);
			if (respuesta['ok']){
				
				if (accion == 'ADD'){
					this.matriz.permisos.push(clave);
				}
				else{
					this.matriz.permisos = this.matriz.permisos.filter(p => p != clave);
				}
				this.actualizar_tabla();
			}
			else{
				this.dom.invertir_casilla(casilla);
				this.dom.abrirModalError(respuesta['code']);
			}
		});
	}

	
	/**
	 * Repite el SEARCH sin tocar el formulario abierto y redibuja la tabla (o el mensaje de tabla vacía).
	 *
	 * @returns {void}
	 */
	actualizar_tabla(){
		this.access_functions.peticionBackGeneral('', this.nombreentidad, 'SEARCH')
		.then((respuesta) => {
			if (respuesta['code'] == 'RECORDSET_DATOS'){
				this.datos = respuesta['resource'];
				this.atributos = Object.keys(this.datos[0]);
				this.dom.assign_property_value('IU_manage_table','class','');
				this.crearTablaDatos(this.datos, this.mostrarespecial);
			}
			else{
				this.dom.mostrar_tabla_vacia('IU_manage_table');
			}
		});
	}

	/**
	 * Crea y muestra el formulario de borrado (DELETE) de rolaccionfuncionalidad con los datos de la tupla en solo lectura.
	 * Los selects de las claves muestran solo el valor de la tupla (fijar_claves).
	 *
	 * @param {Object} fila Datos de la tupla seleccionada en la tabla (atributo → valor).
	 * @returns {void}
	 */
	createForm_DELETE(fila){
		fila = this.normalizar_fila(fila);
		this.dom.assign_property_value('class_contenido_titulo_form','class','text_contenido_titulo_form_rolaccionfuncionalidad_DELETE');
		this.dom.colocar_contenido('contenedor_IU_form', this.manual_form_creation());
		this.dom.show_element('Div_IU_form','block');

		this.dom.assign_property_value('form_iu','action','javascript:entidad.DELETE();');

		this.fijar_claves(fila);
		this.dom.colocartodosreadonly('form_iu');
		this.dom.colocarboton('DELETE');

		setLang();
	}

	/**
	 * Muestra en solo lectura el detalle (SHOWCURRENT) de una tupla de rolaccionfuncionalidad, sin botón de acción.
	 * Los selects de las claves muestran solo el valor de la tupla (fijar_claves).
	 *
	 * @param {Object} fila Datos de la tupla seleccionada en la tabla (atributo → valor).
	 * @returns {void}
	 */
	createForm_SHOWCURRENT(fila){
		fila = this.normalizar_fila(fila);
		this.dom.assign_property_value('class_contenido_titulo_form','class','text_contenido_titulo_form_rolaccionfuncionalidad_SHOWCURRENT');
		this.dom.colocar_contenido('contenedor_IU_form', this.manual_form_creation());
		this.dom.show_element('Div_IU_form','block');

		this.fijar_claves(fila);
		this.dom.colocartodosreadonly('form_iu');

		setLang();
	}

	/**
	 * Crea y muestra el formulario de búsqueda (SEARCH) de rolaccionfuncionalidad con sus validaciones de campo y de submit.
	 * Rellena los selects con los valores que aparecen en la relación (cargar_selects_busqueda).
	 *
	 * @returns {void}
	 */
	createForm_SEARCH(){
		this.dom.assign_property_value('class_contenido_titulo_form','class','text_contenido_titulo_form_rolaccionfuncionalidad_SEARCH');
		this.dom.colocar_contenido('contenedor_IU_form', this.manual_form_creation());
		this.dom.show_element('Div_IU_form','block');

		this.dom.assign_property_value('form_iu','onsubmit','return entidad.dom.validarsubmit(entidad.SEARCH_submit_'+this.nombreentidad+'())');
		this.dom.assign_property_value('form_iu','action','javascript:entidad.SEARCH();');

		this.dom.colocarvalidaciones('form_iu','SEARCH');
		this.dom.colocarboton('SEARCH');

		
		this.dom.rellenarselect('id_funcionalidad', [], 'id_funcionalidad', 'nombre_funcionalidad');
		this.dom.rellenarselect('id_accion', [], 'id_accion', 'nombre_accion');
		this.dom.rellenarselect('id_rol', [], 'id_rol', 'rol_name');

		this.cargar_selects_busqueda([['id_funcionalidad', 'funcionalidad', 'nombre_funcionalidad'], ['id_accion', 'accion', 'nombre_accion'], ['id_rol', 'rol', 'rol_name']]);

		setLang();
	}

	

	
	/**
	 * Devuelve el valor de un atributo tal como se debe mostrar en la tabla.
	 * Las claves id_funcionalidad, id_accion e id_rol se muestran como 'id - nombre'.
	 *
	 * @param {string} atributo Nombre del atributo.
	 * @param {*} valorentrada Valor recibido del back.
	 * @returns {string} Valor a mostrar.
	 */
	mostrarcambioatributo(atributo, valorentrada){
		switch(atributo){
			case 'id_funcionalidad':
				return this.dom.texto_clave('id_funcionalidad', valorentrada, 'nombre_funcionalidad');
			case 'id_accion':
				return this.dom.texto_clave('id_accion', valorentrada, 'nombre_accion');
			case 'id_rol':
				return this.dom.texto_clave('id_rol', valorentrada, 'rol_name');
			default:
				return valorentrada;
		}
	}

	
	/**
	 * Devuelve una copia de la fila con las claves foráneas reducidas a su id,
	 * porque el back puede devolverlas como objeto o array (id_rol, id_funcionalidad, id_accion).
	 *
	 * @param {Object} fila Datos de la tupla seleccionada en la tabla (atributo → valor).
	 * @returns {Object} Copia de la fila con las claves normalizadas.
	 */
	normalizar_fila(fila){
		var nueva = Object.assign({}, fila);
		nueva.id_funcionalidad = this.dom.valor_clave('id_funcionalidad', fila.id_funcionalidad);
		nueva.id_accion = this.dom.valor_clave('id_accion', fila.id_accion);
		nueva.id_rol = this.dom.valor_clave('id_rol', fila.id_rol);
		return nueva;
	}

	/**
	 * Transforma un atributo de mostrarespecial antes de pintarlo en la tabla.
	 * Lo llama AbstractEntidad.crearTablaDatos y delega en mostrarcambioatributo.
	 *
	 * @param {string} atributo Nombre del atributo.
	 * @param {*} valorentrada Valor recibido del back.
	 * @returns {string} Valor a mostrar en la tabla.
	 */
	cambiarmostrarespecial(atributo, valorentrada){
		return this.mostrarcambioatributo(atributo, valorentrada);
	}

}
