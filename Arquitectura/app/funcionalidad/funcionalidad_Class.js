/**
 * Clase de la entidad funcionalidad.
 *
 * @file funcionalidad_Class.js
 */

/**
 * Entidad funcionalidad: interfaz de gestión (tabla, formularios ADD, EDIT, DELETE, SHOWCURRENT, SEARCH),
 * validaciones de campo y de submit por acción y formato especial de atributos en la tabla.
 *
 * @class
 * @extends AbstractEntidad
 */
class funcionalidad extends AbstractEntidad{

	/**
	 * Crea la entidad funcionalidad: nombre, columnas a mostrar, atributos con formato especial
	 * y clases de apoyo (dom, validaciones y acceso al back).
	 * Fuera del modo test muestra la gestión de la entidad, carga el formulario y hace un SEARCH inicial.
	 *
	 * @param {string|null} [esTest=null] 'test' para crearla en modo pruebas sin tocar la interfaz.
	 */
	constructor(esTest=null){

		super();

		this.nombreentidad = 'funcionalidad';
		this.columnasamostrar = ['id_funcionalidad','nombre_funcionalidad','descrip_funcionalidad'];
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
	 * Devuelve el HTML del formulario form_iu de funcionalidad:
	 * por cada atributo, un label, el campo y un span/a para el mensaje de error.
	 *
	 * @returns {string} HTML del formulario.
	 */
	manual_form_creation(){
		var form_content = `
			<form id='form_iu' action="" method="POST" enctype="multipart/form-data" onsubmit="" class='formulario'>

				<label id="label_id_funcionalidad" class="label_id_funcionalidad">Id funcionalidad</label>
				<input type='text' id='id_funcionalidad' name='id_funcionalidad'></input>
				<span id="span_error_id_funcionalidad"><a id="error_id_funcionalidad"></a></span>
				<br>

				<label id="label_nombre_funcionalidad" class="label_nombre_funcionalidad">Nombre funcionalidad</label>
				<input type='text' id='nombre_funcionalidad' name='nombre_funcionalidad'></input>
				<span id="span_error_nombre_funcionalidad"><a id="error_nombre_funcionalidad"></a></span>
				<br>

				<label id="label_descrip_funcionalidad" class="label_descrip_funcionalidad">Descripción funcionalidad</label>
				<textarea rows="5" cols="33" id='descrip_funcionalidad' name='descrip_funcionalidad'></textarea>
				<span id="span_error_descrip_funcionalidad"><a id="error_descrip_funcionalidad"></a></span>
				<br>

			</form>
		`;
		return form_content;
	}

	

	/**
	 * Validación del campo id_funcionalidad para la acción ADD.
	 * Comprueba, en este orden: tamaño mínimo 1, tamaño máximo 11 y formato `^[0-9]+$`.
	 * Marca el campo con error (y su código) o con éxito en el formulario.
	 *
	 * @returns {(boolean|string)} true si el valor es correcto o el código de error de la primera comprobación que falla.
	 */
	ADD_id_funcionalidad_validation(){
		if (!(this.validations.min_size('id_funcionalidad',1))){
			this.dom.mostrar_error_campo('id_funcionalidad','id_funcionalidad_min_size_ko');
			return "id_funcionalidad_min_size_ko";
		}
		if (!(this.validations.max_size('id_funcionalidad',11))){
			this.dom.mostrar_error_campo('id_funcionalidad','id_funcionalidad_max_size_ko');
			return "id_funcionalidad_max_size_ko";
		}
		if (!(this.validations.format('id_funcionalidad','^[0-9]+$'))){
			this.dom.mostrar_error_campo('id_funcionalidad','id_funcionalidad_format_ko');
			return "id_funcionalidad_format_ko";
		}
		this.dom.mostrar_exito_campo('id_funcionalidad');
		return true;
	}

	/**
	 * Validación del campo nombre_funcionalidad para la acción ADD.
	 * Comprueba, en este orden: tamaño mínimo 5, tamaño máximo 48 y formato `^[A-Za-zñÑ]+$`.
	 * Marca el campo con error (y su código) o con éxito en el formulario.
	 *
	 * @returns {(boolean|string)} true si el valor es correcto o el código de error de la primera comprobación que falla.
	 */
	ADD_nombre_funcionalidad_validation(){
		if (!(this.validations.min_size('nombre_funcionalidad',5))){
			this.dom.mostrar_error_campo('nombre_funcionalidad','nombre_funcionalidad_min_size_ko');
			return "nombre_funcionalidad_min_size_ko";
		}
		if (!(this.validations.max_size('nombre_funcionalidad',48))){
			this.dom.mostrar_error_campo('nombre_funcionalidad','nombre_funcionalidad_max_size_ko');
			return "nombre_funcionalidad_max_size_ko";
		}
		if (!(this.validations.format('nombre_funcionalidad','^[A-Za-zñÑ]+$'))){
			this.dom.mostrar_error_campo('nombre_funcionalidad','nombre_funcionalidad_format_ko');
			return "nombre_funcionalidad_format_ko";
		}
		this.dom.mostrar_exito_campo('nombre_funcionalidad');
		return true;
	}

	/**
	 * Validación del campo descrip_funcionalidad para la acción ADD.
	 * Comprueba, en este orden: tamaño mínimo 5, tamaño máximo 200 y formato `^[A-Za-zñÑ .,;:¿?¡!()-]+$`.
	 * Marca el campo con error (y su código) o con éxito en el formulario.
	 *
	 * @returns {(boolean|string)} true si el valor es correcto o el código de error de la primera comprobación que falla.
	 */
	ADD_descrip_funcionalidad_validation(){
		if (!(this.validations.min_size('descrip_funcionalidad',5))){
			this.dom.mostrar_error_campo('descrip_funcionalidad','descrip_funcionalidad_min_size_ko');
			return "descrip_funcionalidad_min_size_ko";
		}
		if (!(this.validations.max_size('descrip_funcionalidad',200))){
			this.dom.mostrar_error_campo('descrip_funcionalidad','descrip_funcionalidad_max_size_ko');
			return "descrip_funcionalidad_max_size_ko";
		}
		if (!(this.validations.format('descrip_funcionalidad','^[A-Za-zñÑ .,;:¿?¡!()-]+$'))){
			this.dom.mostrar_error_campo('descrip_funcionalidad','descrip_funcionalidad_format_ko');
			return "descrip_funcionalidad_format_ko";
		}
		this.dom.mostrar_exito_campo('descrip_funcionalidad');
		return true;
	}

	
	/**
	 * Validación de submit para la acción ADD de funcionalidad.
	 * Ejecuta la validación de cada campo (nombre_funcionalidad, descrip_funcionalidad) y resume el resultado.
	 *
	 * @returns {(boolean|Object)} true si todos los campos son correctos; si no, objeto campo → resultado (true o código de error).
	 */
	ADD_submit_funcionalidad(){
		var set_result = {};
		set_result.nombre_funcionalidad = this.ADD_nombre_funcionalidad_validation();
		set_result.descrip_funcionalidad = this.ADD_descrip_funcionalidad_validation();
		return this.resultado_submit(set_result);
	}

	

	/**
	 * Validación del campo id_funcionalidad para la acción EDIT.
	 * Aplica las mismas comprobaciones que en ADD (ADD_id_funcionalidad_validation).
	 *
	 * @returns {(boolean|string)} true si el valor es correcto o el código de error de la primera comprobación que falla.
	 */
	EDIT_id_funcionalidad_validation(){
		return this.ADD_id_funcionalidad_validation();
	}

	/**
	 * Validación del campo nombre_funcionalidad para la acción EDIT.
	 * Aplica las mismas comprobaciones que en ADD (ADD_nombre_funcionalidad_validation).
	 *
	 * @returns {(boolean|string)} true si el valor es correcto o el código de error de la primera comprobación que falla.
	 */
	EDIT_nombre_funcionalidad_validation(){
		return this.ADD_nombre_funcionalidad_validation();
	}

	/**
	 * Validación del campo descrip_funcionalidad para la acción EDIT.
	 * Aplica las mismas comprobaciones que en ADD (ADD_descrip_funcionalidad_validation).
	 *
	 * @returns {(boolean|string)} true si el valor es correcto o el código de error de la primera comprobación que falla.
	 */
	EDIT_descrip_funcionalidad_validation(){
		return this.ADD_descrip_funcionalidad_validation();
	}

	/**
	 * Validación de submit para la acción EDIT de funcionalidad.
	 * Ejecuta la validación de cada campo (id_funcionalidad, nombre_funcionalidad, descrip_funcionalidad) y resume el resultado.
	 *
	 * @returns {(boolean|Object)} true si todos los campos son correctos; si no, objeto campo → resultado (true o código de error).
	 */
	EDIT_submit_funcionalidad(){
		var set_result = {};
		set_result.id_funcionalidad = this.EDIT_id_funcionalidad_validation();
		set_result.nombre_funcionalidad = this.EDIT_nombre_funcionalidad_validation();
		set_result.descrip_funcionalidad = this.EDIT_descrip_funcionalidad_validation();
		return this.resultado_submit(set_result);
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
	 * Validación del campo nombre_funcionalidad para la acción SEARCH.
	 * Comprueba, en este orden: tamaño máximo 48 y formato `^[A-Za-zñÑ]*$`.
	 * Marca el campo con error (y su código) o con éxito en el formulario.
	 *
	 * @returns {(boolean|string)} true si el valor es correcto o el código de error de la primera comprobación que falla.
	 */
	SEARCH_nombre_funcionalidad_validation(){
		if (!(this.validations.max_size('nombre_funcionalidad',48))){
			this.dom.mostrar_error_campo('nombre_funcionalidad','nombre_funcionalidad_max_size_ko');
			return "nombre_funcionalidad_max_size_ko";
		}
		if (!(this.validations.format('nombre_funcionalidad','^[A-Za-zñÑ]*$'))){
			this.dom.mostrar_error_campo('nombre_funcionalidad','nombre_funcionalidad_format_ko');
			return "nombre_funcionalidad_format_ko";
		}
		this.dom.mostrar_exito_campo('nombre_funcionalidad');
		return true;
	}

	/**
	 * Validación del campo descrip_funcionalidad para la acción SEARCH.
	 * Comprueba, en este orden: tamaño máximo 200 y formato `^[A-Za-zñÑ .,;:¿?¡!()-]*$`.
	 * Marca el campo con error (y su código) o con éxito en el formulario.
	 *
	 * @returns {(boolean|string)} true si el valor es correcto o el código de error de la primera comprobación que falla.
	 */
	SEARCH_descrip_funcionalidad_validation(){
		if (!(this.validations.max_size('descrip_funcionalidad',200))){
			this.dom.mostrar_error_campo('descrip_funcionalidad','descrip_funcionalidad_max_size_ko');
			return "descrip_funcionalidad_max_size_ko";
		}
		if (!(this.validations.format('descrip_funcionalidad','^[A-Za-zñÑ .,;:¿?¡!()-]*$'))){
			this.dom.mostrar_error_campo('descrip_funcionalidad','descrip_funcionalidad_format_ko');
			return "descrip_funcionalidad_format_ko";
		}
		this.dom.mostrar_exito_campo('descrip_funcionalidad');
		return true;
	}

	/**
	 * Validación de submit para la acción SEARCH de funcionalidad.
	 * Ejecuta la validación de cada campo (id_funcionalidad, nombre_funcionalidad, descrip_funcionalidad) y resume el resultado.
	 *
	 * @returns {(boolean|Object)} true si todos los campos son correctos; si no, objeto campo → resultado (true o código de error).
	 */
	SEARCH_submit_funcionalidad(){
		var set_result = {};
		set_result.id_funcionalidad = this.SEARCH_id_funcionalidad_validation();
		set_result.nombre_funcionalidad = this.SEARCH_nombre_funcionalidad_validation();
		set_result.descrip_funcionalidad = this.SEARCH_descrip_funcionalidad_validation();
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
	 * Crea y muestra el formulario de alta (ADD) de funcionalidad con sus validaciones de campo y de submit.
	 * Oculta id_funcionalidad porque es autoincremental.
	 *
	 * @returns {void}
	 */
	createForm_ADD(){
		this.dom.assign_property_value('class_contenido_titulo_form','class','text_contenido_titulo_form_funcionalidad_ADD');
		this.dom.colocar_contenido('contenedor_IU_form', this.manual_form_creation());
		this.dom.show_element('Div_IU_form','block');

		this.dom.assign_property_value('form_iu','onsubmit','return entidad.dom.validarsubmit(entidad.ADD_submit_'+this.nombreentidad+'())');
		this.dom.assign_property_value('form_iu','action','javascript:entidad.ADD();');

		
		this.dom.hide_element_form('id_funcionalidad');

		this.dom.colocarvalidaciones('form_iu','ADD');
		this.dom.colocarboton('ADD');

		setLang();
	}

	/**
	 * Crea y muestra el formulario de edición (EDIT) de funcionalidad relleno con los datos de la tupla.
	 * Deja id_funcionalidad (clave primaria) en solo lectura.
	 *
	 * @param {Object} fila Datos de la tupla seleccionada en la tabla (atributo → valor).
	 * @returns {void}
	 */
	createForm_EDIT(fila){
		this.dom.assign_property_value('class_contenido_titulo_form','class','text_contenido_titulo_form_funcionalidad_EDIT');
		this.dom.colocar_contenido('contenedor_IU_form', this.manual_form_creation());
		this.dom.show_element('Div_IU_form','block');

		this.dom.assign_property_value('form_iu','onsubmit','return entidad.dom.validarsubmit(entidad.EDIT_submit_'+this.nombreentidad+'())');
		this.dom.assign_property_value('form_iu','action','javascript:entidad.EDIT();');

		this.dom.rellenarvaloresform(fila);
		this.dom.colocarvalidaciones('form_iu','EDIT');

		
		this.dom.assign_property_value('id_funcionalidad','readonly','true');

		this.dom.colocarboton('EDIT');

		setLang();
	}

	/**
	 * Crea y muestra el formulario de borrado (DELETE) de funcionalidad con los datos de la tupla en solo lectura.
	 *
	 * @param {Object} fila Datos de la tupla seleccionada en la tabla (atributo → valor).
	 * @returns {void}
	 */
	createForm_DELETE(fila){
		this.dom.assign_property_value('class_contenido_titulo_form','class','text_contenido_titulo_form_funcionalidad_DELETE');
		this.dom.colocar_contenido('contenedor_IU_form', this.manual_form_creation());
		this.dom.show_element('Div_IU_form','block');

		this.dom.assign_property_value('form_iu','action','javascript:entidad.DELETE();');

		this.dom.rellenarvaloresform(fila);
		this.dom.colocartodosreadonly('form_iu');
		this.dom.colocarboton('DELETE');

		setLang();
	}

	/**
	 * Muestra en solo lectura el detalle (SHOWCURRENT) de una tupla de funcionalidad, sin botón de acción.
	 *
	 * @param {Object} fila Datos de la tupla seleccionada en la tabla (atributo → valor).
	 * @returns {void}
	 */
	createForm_SHOWCURRENT(fila){
		this.dom.assign_property_value('class_contenido_titulo_form','class','text_contenido_titulo_form_funcionalidad_SHOWCURRENT');
		this.dom.colocar_contenido('contenedor_IU_form', this.manual_form_creation());
		this.dom.show_element('Div_IU_form','block');

		this.dom.rellenarvaloresform(fila);
		this.dom.colocartodosreadonly('form_iu');

		setLang();
	}

	/**
	 * Crea y muestra el formulario de búsqueda (SEARCH) de funcionalidad con sus validaciones de campo y de submit.
	 *
	 * @returns {void}
	 */
	createForm_SEARCH(){
		this.dom.assign_property_value('class_contenido_titulo_form','class','text_contenido_titulo_form_funcionalidad_SEARCH');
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
