/**
 * Clase de la entidad accion.
 *
 * @file accion_Class.js
 */

/**
 * Entidad accion: interfaz de gestión (tabla, formularios ADD, EDIT, DELETE, SHOWCURRENT, SEARCH),
 * validaciones de campo y de submit por acción y formato especial de atributos en la tabla.
 *
 * @class
 * @extends AbstractEntidad
 */
class accion extends AbstractEntidad{
	
	/**
	 * Crea la entidad accion: nombre, columnas a mostrar, atributos con formato especial
	 * y clases de apoyo (dom, validaciones y acceso al back).
	 * Fuera del modo test muestra la gestión de la entidad, carga el formulario y hace un SEARCH inicial.
	 *
	 * @param {string|null} [esTest=null] 'test' para crearla en modo pruebas sin tocar la interfaz.
	 */
	constructor(esTest=null){

		super();

		this.nombreentidad = 'accion';
		this.columnasamostrar = ['id_accion','nombre_accion','descrip_accion'];
		this.mostrarespecial = [];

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
	 * Devuelve el HTML del formulario form_iu de accion:
	 * por cada atributo, un label, el campo y un span/a para el mensaje de error.
	 *
	 * @returns {string} HTML del formulario.
	 */
	manual_form_creation(){
		var form_content = `
			<form id='form_iu' action="" method="POST" enctype="multipart/form-data" onsubmit="" class='formulario'>

				<label id="label_id_accion" class="label_id_accion">Id acción</label>
				<input type='text' id='id_accion' name='id_accion'></input>
				<span id="span_error_id_accion"><a id="error_id_accion"></a></span>
				<br>

				<label id="label_nombre_accion" class="label_nombre_accion">Nombre acción</label>
				<input type='text' id='nombre_accion' name='nombre_accion'></input>
				<span id="span_error_nombre_accion"><a id="error_nombre_accion"></a></span>
				<br>

				<label id="label_descrip_accion" class="label_descrip_accion">Descripción acción</label>
				<textarea rows="5" cols="33" id='descrip_accion' name='descrip_accion'></textarea>
				<span id="span_error_descrip_accion"><a id="error_descrip_accion"></a></span>
				<br>

			</form>
		`;
		return form_content;
	}

	

	/**
	 * Validación del campo id_accion para la acción ADD.
	 * Comprueba, en este orden: tamaño mínimo 1, tamaño máximo 11 y formato `^[0-9]+$`.
	 * Marca el campo con error (y su código) o con éxito en el formulario.
	 *
	 * @returns {(boolean|string)} true si el valor es correcto o el código de error de la primera comprobación que falla.
	 */
	ADD_id_accion_validation(){
		if (!(this.validations.min_size('id_accion',1))){
			this.dom.mostrar_error_campo('id_accion','id_accion_min_size_ko');
			return "id_accion_min_size_ko";
		}
		if (!(this.validations.max_size('id_accion',11))){
			this.dom.mostrar_error_campo('id_accion','id_accion_max_size_ko');
			return "id_accion_max_size_ko";
		}
		if (!(this.validations.format('id_accion','^[0-9]+$'))){
			this.dom.mostrar_error_campo('id_accion','id_accion_format_ko');
			return "id_accion_format_ko";
		}
		this.dom.mostrar_exito_campo('id_accion');
		return true;
	}

	/**
	 * Validación del campo nombre_accion para la acción ADD.
	 * Comprueba, en este orden: tamaño mínimo 5, tamaño máximo 48 y formato `^[A-Za-zñÑ]+$`.
	 * Marca el campo con error (y su código) o con éxito en el formulario.
	 *
	 * @returns {(boolean|string)} true si el valor es correcto o el código de error de la primera comprobación que falla.
	 */
	ADD_nombre_accion_validation(){
		if (!(this.validations.min_size('nombre_accion',5))){
			this.dom.mostrar_error_campo('nombre_accion','nombre_accion_min_size_ko');
			return "nombre_accion_min_size_ko";
		}
		if (!(this.validations.max_size('nombre_accion',48))){
			this.dom.mostrar_error_campo('nombre_accion','nombre_accion_max_size_ko');
			return "nombre_accion_max_size_ko";
		}
		if (!(this.validations.format('nombre_accion','^[A-Za-zñÑ]+$'))){
			this.dom.mostrar_error_campo('nombre_accion','nombre_accion_format_ko');
			return "nombre_accion_format_ko";
		}
		this.dom.mostrar_exito_campo('nombre_accion');
		return true;
	}

	/**
	 * Validación del campo descrip_accion para la acción ADD.
	 * Comprueba, en este orden: tamaño mínimo 5, tamaño máximo 200 y formato `^[A-Za-zñÑ .,;:¿?¡!()-]+$`.
	 * Marca el campo con error (y su código) o con éxito en el formulario.
	 *
	 * @returns {(boolean|string)} true si el valor es correcto o el código de error de la primera comprobación que falla.
	 */
	ADD_descrip_accion_validation(){
		if (!(this.validations.min_size('descrip_accion',5))){
			this.dom.mostrar_error_campo('descrip_accion','descrip_accion_min_size_ko');
			return "descrip_accion_min_size_ko";
		}
		if (!(this.validations.max_size('descrip_accion',200))){
			this.dom.mostrar_error_campo('descrip_accion','descrip_accion_max_size_ko');
			return "descrip_accion_max_size_ko";
		}
		if (!(this.validations.format('descrip_accion','^[A-Za-zñÑ .,;:¿?¡!()-]+$'))){
			this.dom.mostrar_error_campo('descrip_accion','descrip_accion_format_ko');
			return "descrip_accion_format_ko";
		}
		this.dom.mostrar_exito_campo('descrip_accion');
		return true;
	}

	/**
	 * Validación de submit para la acción ADD de accion.
	 * Ejecuta la validación de cada campo (nombre_accion, descrip_accion) y resume el resultado.
	 *
	 * @returns {(boolean|Object)} true si todos los campos son correctos; si no, objeto campo → resultado (true o código de error).
	 */
	ADD_submit_accion(){
		var set_result = {};
		set_result.nombre_accion = this.ADD_nombre_accion_validation();
		set_result.descrip_accion = this.ADD_descrip_accion_validation();
		return this.resultado_submit(set_result);
	}

	

	/**
	 * Validación del campo id_accion para la acción EDIT.
	 * Aplica las mismas comprobaciones que en ADD (ADD_id_accion_validation).
	 *
	 * @returns {(boolean|string)} true si el valor es correcto o el código de error de la primera comprobación que falla.
	 */
	EDIT_id_accion_validation(){
		return this.ADD_id_accion_validation();
	}

	/**
	 * Validación del campo nombre_accion para la acción EDIT.
	 * Aplica las mismas comprobaciones que en ADD (ADD_nombre_accion_validation).
	 *
	 * @returns {(boolean|string)} true si el valor es correcto o el código de error de la primera comprobación que falla.
	 */
	EDIT_nombre_accion_validation(){
		return this.ADD_nombre_accion_validation();
	}

	/**
	 * Validación del campo descrip_accion para la acción EDIT.
	 * Aplica las mismas comprobaciones que en ADD (ADD_descrip_accion_validation).
	 *
	 * @returns {(boolean|string)} true si el valor es correcto o el código de error de la primera comprobación que falla.
	 */
	EDIT_descrip_accion_validation(){
		return this.ADD_descrip_accion_validation();
	}

	/**
	 * Validación de submit para la acción EDIT de accion.
	 * Ejecuta la validación de cada campo (id_accion, nombre_accion, descrip_accion) y resume el resultado.
	 *
	 * @returns {(boolean|Object)} true si todos los campos son correctos; si no, objeto campo → resultado (true o código de error).
	 */
	EDIT_submit_accion(){
		var set_result = {};
		set_result.id_accion = this.EDIT_id_accion_validation();
		set_result.nombre_accion = this.EDIT_nombre_accion_validation();
		set_result.descrip_accion = this.EDIT_descrip_accion_validation();
		return this.resultado_submit(set_result);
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
	 * Validación del campo nombre_accion para la acción SEARCH.
	 * Comprueba, en este orden: tamaño máximo 48 y formato `^[A-Za-zñÑ]*$`.
	 * Marca el campo con error (y su código) o con éxito en el formulario.
	 *
	 * @returns {(boolean|string)} true si el valor es correcto o el código de error de la primera comprobación que falla.
	 */
	SEARCH_nombre_accion_validation(){
		if (!(this.validations.max_size('nombre_accion',48))){
			this.dom.mostrar_error_campo('nombre_accion','nombre_accion_max_size_ko');
			return "nombre_accion_max_size_ko";
		}
		if (!(this.validations.format('nombre_accion','^[A-Za-zñÑ]*$'))){
			this.dom.mostrar_error_campo('nombre_accion','nombre_accion_format_ko');
			return "nombre_accion_format_ko";
		}
		this.dom.mostrar_exito_campo('nombre_accion');
		return true;
	}

	/**
	 * Validación del campo descrip_accion para la acción SEARCH.
	 * Comprueba, en este orden: tamaño máximo 200 y formato `^[A-Za-zñÑ .,;:¿?¡!()-]*$`.
	 * Marca el campo con error (y su código) o con éxito en el formulario.
	 *
	 * @returns {(boolean|string)} true si el valor es correcto o el código de error de la primera comprobación que falla.
	 */
	SEARCH_descrip_accion_validation(){
		if (!(this.validations.max_size('descrip_accion',200))){
			this.dom.mostrar_error_campo('descrip_accion','descrip_accion_max_size_ko');
			return "descrip_accion_max_size_ko";
		}
		if (!(this.validations.format('descrip_accion','^[A-Za-zñÑ .,;:¿?¡!()-]*$'))){
			this.dom.mostrar_error_campo('descrip_accion','descrip_accion_format_ko');
			return "descrip_accion_format_ko";
		}
		this.dom.mostrar_exito_campo('descrip_accion');
		return true;
	}

	/**
	 * Validación de submit para la acción SEARCH de accion.
	 * Ejecuta la validación de cada campo (id_accion, nombre_accion, descrip_accion) y resume el resultado.
	 *
	 * @returns {(boolean|Object)} true si todos los campos son correctos; si no, objeto campo → resultado (true o código de error).
	 */
	SEARCH_submit_accion(){
		var set_result = {};
		set_result.id_accion = this.SEARCH_id_accion_validation();
		set_result.nombre_accion = this.SEARCH_nombre_accion_validation();
		set_result.descrip_accion = this.SEARCH_descrip_accion_validation();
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
	 * Crea y muestra el formulario de alta (ADD) de accion con sus validaciones de campo y de submit.
	 * Oculta id_accion porque es autoincremental.
	 *
	 * @returns {void}
	 */
	createForm_ADD(){
		this.dom.assign_property_value('class_contenido_titulo_form','class','text_contenido_titulo_form_accion_ADD');
		this.dom.colocar_contenido('contenedor_IU_form', this.manual_form_creation());
		this.dom.show_element('Div_IU_form','block');

		this.dom.assign_property_value('form_iu','onsubmit','return entidad.dom.validarsubmit(entidad.ADD_submit_'+this.nombreentidad+'())');
		this.dom.assign_property_value('form_iu','action','javascript:entidad.ADD();');

		
		this.dom.hide_element_form('id_accion');

		this.dom.colocarvalidaciones('form_iu','ADD');
		this.dom.colocarboton('ADD');

		setLang();
	}

	/**
	 * Crea y muestra el formulario de edición (EDIT) de accion relleno con los datos de la tupla.
	 * Deja id_accion (clave primaria) en solo lectura.
	 *
	 * @param {Object} fila Datos de la tupla seleccionada en la tabla (atributo → valor).
	 * @returns {void}
	 */
	createForm_EDIT(fila){
		this.dom.assign_property_value('class_contenido_titulo_form','class','text_contenido_titulo_form_accion_EDIT');
		this.dom.colocar_contenido('contenedor_IU_form', this.manual_form_creation());
		this.dom.show_element('Div_IU_form','block');

		this.dom.assign_property_value('form_iu','onsubmit','return entidad.dom.validarsubmit(entidad.EDIT_submit_'+this.nombreentidad+'())');
		this.dom.assign_property_value('form_iu','action','javascript:entidad.EDIT();');

		this.dom.rellenarvaloresform(fila);
		this.dom.colocarvalidaciones('form_iu','EDIT');

		
		this.dom.assign_property_value('id_accion','readonly','true');

		this.dom.colocarboton('EDIT');

		setLang();
	}

	/**
	 * Crea y muestra el formulario de borrado (DELETE) de accion con los datos de la tupla en solo lectura.
	 *
	 * @param {Object} fila Datos de la tupla seleccionada en la tabla (atributo → valor).
	 * @returns {void}
	 */
	createForm_DELETE(fila){
		this.dom.assign_property_value('class_contenido_titulo_form','class','text_contenido_titulo_form_accion_DELETE');
		this.dom.colocar_contenido('contenedor_IU_form', this.manual_form_creation());
		this.dom.show_element('Div_IU_form','block');

		this.dom.assign_property_value('form_iu','action','javascript:entidad.DELETE();');

		this.dom.rellenarvaloresform(fila);
		this.dom.colocartodosreadonly('form_iu');
		this.dom.colocarboton('DELETE');

		setLang();
	}

	/**
	 * Muestra en solo lectura el detalle (SHOWCURRENT) de una tupla de accion, sin botón de acción.
	 *
	 * @param {Object} fila Datos de la tupla seleccionada en la tabla (atributo → valor).
	 * @returns {void}
	 */
	createForm_SHOWCURRENT(fila){
		this.dom.assign_property_value('class_contenido_titulo_form','class','text_contenido_titulo_form_accion_SHOWCURRENT');
		this.dom.colocar_contenido('contenedor_IU_form', this.manual_form_creation());
		this.dom.show_element('Div_IU_form','block');

		this.dom.rellenarvaloresform(fila);
		this.dom.colocartodosreadonly('form_iu');

		setLang();
	}

	/**
	 * Crea y muestra el formulario de búsqueda (SEARCH) de accion con sus validaciones de campo y de submit.
	 *
	 * @returns {void}
	 */
	createForm_SEARCH(){
		this.dom.assign_property_value('class_contenido_titulo_form','class','text_contenido_titulo_form_accion_SEARCH');
		this.dom.colocar_contenido('contenedor_IU_form', this.manual_form_creation());
		this.dom.show_element('Div_IU_form','block');

		this.dom.assign_property_value('form_iu','onsubmit','return entidad.dom.validarsubmit(entidad.SEARCH_submit_'+this.nombreentidad+'())');
		this.dom.assign_property_value('form_iu','action','javascript:entidad.SEARCH();');

		this.dom.colocarvalidaciones('form_iu','SEARCH');
		this.dom.colocarboton('SEARCH');

		setLang();
	}

	

	/**
	 * Devuelve el valor de un atributo tal como se debe mostrar en la tabla.
	 * Esta entidad no tiene atributos con formato especial: devuelve el valor sin cambios.
	 *
	 * @param {string} atributo Nombre del atributo.
	 * @param {*} valorentrada Valor recibido del back.
	 * @returns {string} Valor a mostrar.
	 */
	mostrarcambioatributo(atributo, valorentrada){
		return valorentrada;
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
