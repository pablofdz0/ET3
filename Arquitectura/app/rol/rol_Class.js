class rol extends AbstractEntidad{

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

	ADD_submit_rol(){
		var set_result = {};
		set_result.rol_name = this.ADD_rol_name_validation();
		set_result.rol_description = this.ADD_rol_description_validation();
		return this.resultado_submit(set_result);
	}

	

	EDIT_id_rol_validation(){
		return this.ADD_id_rol_validation();
	}

	EDIT_rol_name_validation(){
		return this.ADD_rol_name_validation();
	}

	EDIT_rol_description_validation(){
		return this.ADD_rol_description_validation();
	}

	EDIT_submit_rol(){
		var set_result = {};
		set_result.id_rol = this.EDIT_id_rol_validation();
		set_result.rol_name = this.EDIT_rol_name_validation();
		set_result.rol_description = this.EDIT_rol_description_validation();
		return this.resultado_submit(set_result);
	}

	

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

	SEARCH_submit_rol(){
		var set_result = {};
		set_result.id_rol = this.SEARCH_id_rol_validation();
		set_result.rol_name = this.SEARCH_rol_name_validation();
		set_result.rol_description = this.SEARCH_rol_description_validation();
		return this.resultado_submit(set_result);
	}

	
	resultado_submit(set_result){
		for (var campo in set_result){
			if (set_result[campo] !== true){
				return set_result;
			}
		}
		return true;
	}

	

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

	createForm_SHOWCURRENT(fila){
		this.dom.assign_property_value('class_contenido_titulo_form','class','text_contenido_titulo_form_rol_SHOWCURRENT');
		this.dom.colocar_contenido('contenedor_IU_form', this.manual_form_creation());
		this.dom.show_element('Div_IU_form','block');

		this.dom.rellenarvaloresform(fila);
		this.dom.colocartodosreadonly('form_iu');

		setLang();
	}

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

	

	
	mostrarcambioatributo(atributo, valorentrada){
		return valorentrada;
	}

	
	cambiarmostrarespecial(atributo, valorentrada){
		return this.mostrarcambioatributo(atributo, valorentrada);
	}

}
