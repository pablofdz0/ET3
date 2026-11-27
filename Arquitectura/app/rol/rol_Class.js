/**
 * Clase de la entidad rol.
 *
 * @file rol_Class.js
 */

/**
 * Entidad rol: interfaz de gestión (tabla, formularios ADD, EDIT, DELETE, SHOWCURRENT, SEARCH),
 * validaciones de campo y de submit por acción y formato especial de atributos en la tabla.
 *
 * @class
 * @extends AbstractEntidad
 */
class rol extends AbstractEntidad{

	/**
	 * Crea la entidad rol: nombre, columnas a mostrar, atributos con formato especial
	 * y clases de apoyo (dom, validaciones y acceso al back).
	 * Fuera del modo test muestra la gestión de la entidad, carga el formulario y hace un SEARCH inicial.
	 *
	 * @param {string|null} [esTest=null] 'test' para crearla en modo pruebas sin tocar la interfaz.
	 */
	constructor(esTest=null){

		super();

		this.nombreentidad = 'rol';
		this.columnasamostrar = ['id_rol','rol_name','rol_description'];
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
	 * Devuelve el HTML del formulario form_iu de rol:
	 * por cada atributo, un label, el campo y un span/a para el mensaje de error.
	 *
	 * @returns {string} HTML del formulario.
	 */
	manual_form_creation(){
		var form_content = `
			<form id='form_iu' action="" method="POST" enctype="multipart/form-data" onsubmit="" class='formulario'>

				<label id="label_id_rol" class="label_id_rol">Id rol</label>
				<input type='text' id='id_rol' name='id_rol'></input>
				<span id="span_error_id_rol"><a id="error_id_rol"></a></span>
				<br>

				<label id="label_rol_name" class="label_rol_name">Nombre rol</label>
				<input type='text' id='rol_name' name='rol_name'></input>
				<span id="span_error_rol_name"><a id="error_rol_name"></a></span>
				<br>

				<label id="label_rol_description" class="label_rol_description">Descripción rol</label>
				<textarea rows="5" cols="33" id='rol_description' name='rol_description'></textarea>
				<span id="span_error_rol_description"><a id="error_rol_description"></a></span>
				<br>

			</form>
		`;
		return form_content;
	}

	

	/**
	 * Validación del campo id_rol para la acción ADD.
	 * Comprueba, en este orden: tamaño mínimo 1, tamaño máximo 11 y formato `^[0-9]+$`.
	 * Marca el campo con error (y su código) o con éxito en el formulario.
	 *
	 * @returns {(boolean|string)} true si el valor es correcto o el código de error de la primera comprobación que falla.
	 */
	ADD_id_rol_validation(){
		if (!(this.validations.min_size('id_rol',1))){
			this.dom.mostrar_error_campo('id_rol','id_rol_min_size_ko');
			return "id_rol_min_size_ko";
		}
		if (!(this.validations.max_size('id_rol',11))){
			this.dom.mostrar_error_campo('id_rol','id_rol_max_size_ko');
			return "id_rol_max_size_ko";
		}
		if (!(this.validations.format('id_rol','^[0-9]+$'))){
			this.dom.mostrar_error_campo('id_rol','id_rol_format_ko');
			return "id_rol_format_ko";
		}
		this.dom.mostrar_exito_campo('id_rol');
		return true;
	}

	/**
	 * Validación del campo rol_name para la acción ADD.
	 * Comprueba, en este orden: tamaño mínimo 5, tamaño máximo 48 y formato `^[A-Za-z]+$`.
	 * Marca el campo con error (y su código) o con éxito en el formulario.
	 *
	 * @returns {(boolean|string)} true si el valor es correcto o el código de error de la primera comprobación que falla.
	 */
	ADD_rol_name_validation(){
		if (!(this.validations.min_size('rol_name',5))){
			this.dom.mostrar_error_campo('rol_name','rol_name_min_size_ko');
			return "rol_name_min_size_ko";
		}
		if (!(this.validations.max_size('rol_name',48))){
			this.dom.mostrar_error_campo('rol_name','rol_name_max_size_ko');
			return "rol_name_max_size_ko";
		}
		if (!(this.validations.format('rol_name','^[A-Za-z]+$'))){
			this.dom.mostrar_error_campo('rol_name','rol_name_format_ko');
			return "rol_name_format_ko";
		}
		this.dom.mostrar_exito_campo('rol_name');
		return true;
	}

	/**
	 * Validación del campo rol_description para la acción ADD.
	 * Comprueba, en este orden: tamaño mínimo 5, tamaño máximo 200 y formato `^[A-Za-zñÑ .,;:¿?¡!()-]+$`.
	 * Marca el campo con error (y su código) o con éxito en el formulario.
	 *
	 * @returns {(boolean|string)} true si el valor es correcto o el código de error de la primera comprobación que falla.
	 */
	ADD_rol_description_validation(){
		if (!(this.validations.min_size('rol_description',5))){
			this.dom.mostrar_error_campo('rol_description','rol_description_min_size_ko');
			return "rol_description_min_size_ko";
		}
		if (!(this.validations.max_size('rol_description',200))){
			this.dom.mostrar_error_campo('rol_description','rol_description_max_size_ko');
			return "rol_description_max_size_ko";
		}
		if (!(this.validations.format('rol_description','^[A-Za-zñÑ .,;:¿?¡!()-]+$'))){
			this.dom.mostrar_error_campo('rol_description','rol_description_format_ko');
			return "rol_description_format_ko";
		}
		this.dom.mostrar_exito_campo('rol_description');
		return true;
	}

	/**
	 * Validación de submit para la acción ADD de rol.
	 * Ejecuta la validación de cada campo (rol_name, rol_description) y resume el resultado.
	 *
	 * @returns {(boolean|Object)} true si todos los campos son correctos; si no, objeto campo → resultado (true o código de error).
	 */
	ADD_submit_rol(){
		var set_result = {};
		set_result.rol_name = this.ADD_rol_name_validation();
		set_result.rol_description = this.ADD_rol_description_validation();
		return this.resultado_submit(set_result);
	}

	

	/**
	 * Validación del campo id_rol para la acción EDIT.
	 * Aplica las mismas comprobaciones que en ADD (ADD_id_rol_validation).
	 *
	 * @returns {(boolean|string)} true si el valor es correcto o el código de error de la primera comprobación que falla.
	 */
	EDIT_id_rol_validation(){
		return this.ADD_id_rol_validation();
	}

	/**
	 * Validación del campo rol_name para la acción EDIT.
	 * Aplica las mismas comprobaciones que en ADD (ADD_rol_name_validation).
	 *
	 * @returns {(boolean|string)} true si el valor es correcto o el código de error de la primera comprobación que falla.
	 */
	EDIT_rol_name_validation(){
		return this.ADD_rol_name_validation();
	}

	/**
	 * Validación del campo rol_description para la acción EDIT.
	 * Aplica las mismas comprobaciones que en ADD (ADD_rol_description_validation).
	 *
	 * @returns {(boolean|string)} true si el valor es correcto o el código de error de la primera comprobación que falla.
	 */
	EDIT_rol_description_validation(){
		return this.ADD_rol_description_validation();
	}

	/**
	 * Validación de submit para la acción EDIT de rol.
	 * Ejecuta la validación de cada campo (id_rol, rol_name, rol_description) y resume el resultado.
	 *
	 * @returns {(boolean|Object)} true si todos los campos son correctos; si no, objeto campo → resultado (true o código de error).
	 */
	EDIT_submit_rol(){
		var set_result = {};
		set_result.id_rol = this.EDIT_id_rol_validation();
		set_result.rol_name = this.EDIT_rol_name_validation();
		set_result.rol_description = this.EDIT_rol_description_validation();
		return this.resultado_submit(set_result);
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
	 * Validación del campo rol_name para la acción SEARCH.
	 * Comprueba, en este orden: tamaño máximo 48 y formato `^[A-Za-z]*$`.
	 * Marca el campo con error (y su código) o con éxito en el formulario.
	 *
	 * @returns {(boolean|string)} true si el valor es correcto o el código de error de la primera comprobación que falla.
	 */
	SEARCH_rol_name_validation(){
		if (!(this.validations.max_size('rol_name',48))){
			this.dom.mostrar_error_campo('rol_name','rol_name_max_size_ko');
			return "rol_name_max_size_ko";
		}
		if (!(this.validations.format('rol_name','^[A-Za-z]*$'))){
			this.dom.mostrar_error_campo('rol_name','rol_name_format_ko');
			return "rol_name_format_ko";
		}
		this.dom.mostrar_exito_campo('rol_name');
		return true;
	}

	/**
	 * Validación del campo rol_description para la acción SEARCH.
	 * Comprueba, en este orden: tamaño máximo 200 y formato `^[A-Za-zñÑ .,;:¿?¡!()-]*$`.
	 * Marca el campo con error (y su código) o con éxito en el formulario.
	 *
	 * @returns {(boolean|string)} true si el valor es correcto o el código de error de la primera comprobación que falla.
	 */
	SEARCH_rol_description_validation(){
		if (!(this.validations.max_size('rol_description',200))){
			this.dom.mostrar_error_campo('rol_description','rol_description_max_size_ko');
			return "rol_description_max_size_ko";
		}
		if (!(this.validations.format('rol_description','^[A-Za-zñÑ .,;:¿?¡!()-]*$'))){
			this.dom.mostrar_error_campo('rol_description','rol_description_format_ko');
			return "rol_description_format_ko";
		}
		this.dom.mostrar_exito_campo('rol_description');
		return true;
	}

	/**
	 * Validación de submit para la acción SEARCH de rol.
	 * Ejecuta la validación de cada campo (id_rol, rol_name, rol_description) y resume el resultado.
	 *
	 * @returns {(boolean|Object)} true si todos los campos son correctos; si no, objeto campo → resultado (true o código de error).
	 */
	SEARCH_submit_rol(){
		var set_result = {};
		set_result.id_rol = this.SEARCH_id_rol_validation();
		set_result.rol_name = this.SEARCH_rol_name_validation();
		set_result.rol_description = this.SEARCH_rol_description_validation();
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
	 * Crea y muestra el formulario de alta (ADD) de rol con sus validaciones de campo y de submit.
	 * Oculta id_rol porque es autoincremental.
	 *
	 * @returns {void}
	 */
	createForm_ADD(){
		this.dom.assign_property_value('class_contenido_titulo_form','class','text_contenido_titulo_form_rol_ADD');
		this.dom.colocar_contenido('contenedor_IU_form', this.manual_form_creation());
		this.dom.show_element('Div_IU_form','block');

		this.dom.assign_property_value('form_iu','onsubmit','return entidad.dom.validarsubmit(entidad.ADD_submit_'+this.nombreentidad+'())');
		this.dom.assign_property_value('form_iu','action','javascript:entidad.ADD();');

		
		this.dom.hide_element_form('id_rol');

		this.dom.colocarvalidaciones('form_iu','ADD');
		this.dom.colocarboton('ADD');

		setLang();
	}

	/**
	 * Crea y muestra el formulario de edición (EDIT) de rol relleno con los datos de la tupla.
	 * Deja id_rol (clave primaria) en solo lectura.
	 *
	 * @param {Object} fila Datos de la tupla seleccionada en la tabla (atributo → valor).
	 * @returns {void}
	 */
	createForm_EDIT(fila){
		this.dom.assign_property_value('class_contenido_titulo_form','class','text_contenido_titulo_form_rol_EDIT');
		this.dom.colocar_contenido('contenedor_IU_form', this.manual_form_creation());
		this.dom.show_element('Div_IU_form','block');

		this.dom.assign_property_value('form_iu','onsubmit','return entidad.dom.validarsubmit(entidad.EDIT_submit_'+this.nombreentidad+'())');
		this.dom.assign_property_value('form_iu','action','javascript:entidad.EDIT();');

		this.dom.rellenarvaloresform(fila);
		this.dom.colocarvalidaciones('form_iu','EDIT');

		
		this.dom.assign_property_value('id_rol','readonly','true');

		this.dom.colocarboton('EDIT');

		setLang();
	}

	/**
	 * Crea y muestra el formulario de borrado (DELETE) de rol con los datos de la tupla en solo lectura.
	 *
	 * @param {Object} fila Datos de la tupla seleccionada en la tabla (atributo → valor).
	 * @returns {void}
	 */
	createForm_DELETE(fila){
		this.dom.assign_property_value('class_contenido_titulo_form','class','text_contenido_titulo_form_rol_DELETE');
		this.dom.colocar_contenido('contenedor_IU_form', this.manual_form_creation());
		this.dom.show_element('Div_IU_form','block');

		this.dom.assign_property_value('form_iu','action','javascript:entidad.DELETE();');

		this.dom.rellenarvaloresform(fila);
		this.dom.colocartodosreadonly('form_iu');
		this.dom.colocarboton('DELETE');

		setLang();
	}

	/**
	 * Muestra en solo lectura el detalle (SHOWCURRENT) de una tupla de rol, sin botón de acción.
	 *
	 * @param {Object} fila Datos de la tupla seleccionada en la tabla (atributo → valor).
	 * @returns {void}
	 */
	createForm_SHOWCURRENT(fila){
		this.dom.assign_property_value('class_contenido_titulo_form','class','text_contenido_titulo_form_rol_SHOWCURRENT');
		this.dom.colocar_contenido('contenedor_IU_form', this.manual_form_creation());
		this.dom.show_element('Div_IU_form','block');

		this.dom.rellenarvaloresform(fila);
		this.dom.colocartodosreadonly('form_iu');

		setLang();
	}

	/**
	 * Crea y muestra el formulario de búsqueda (SEARCH) de rol con sus validaciones de campo y de submit.
	 *
	 * @returns {void}
	 */
	createForm_SEARCH(){
		this.dom.assign_property_value('class_contenido_titulo_form','class','text_contenido_titulo_form_rol_SEARCH');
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
