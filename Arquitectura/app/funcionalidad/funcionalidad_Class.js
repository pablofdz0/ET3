class funcionalidad extends AbstractEntidad{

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

	
	ADD_submit_funcionalidad(){
		var set_result = {};
		set_result.nombre_funcionalidad = this.ADD_nombre_funcionalidad_validation();
		set_result.descrip_funcionalidad = this.ADD_descrip_funcionalidad_validation();
		return this.resultado_submit(set_result);
	}

	

	EDIT_id_funcionalidad_validation(){
		return this.ADD_id_funcionalidad_validation();
	}

	EDIT_nombre_funcionalidad_validation(){
		return this.ADD_nombre_funcionalidad_validation();
	}

	EDIT_descrip_funcionalidad_validation(){
		return this.ADD_descrip_funcionalidad_validation();
	}

	EDIT_submit_funcionalidad(){
		var set_result = {};
		set_result.id_funcionalidad = this.EDIT_id_funcionalidad_validation();
		set_result.nombre_funcionalidad = this.EDIT_nombre_funcionalidad_validation();
		set_result.descrip_funcionalidad = this.EDIT_descrip_funcionalidad_validation();
		return this.resultado_submit(set_result);
	}

	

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

	SEARCH_submit_funcionalidad(){
		var set_result = {};
		set_result.id_funcionalidad = this.SEARCH_id_funcionalidad_validation();
		set_result.nombre_funcionalidad = this.SEARCH_nombre_funcionalidad_validation();
		set_result.descrip_funcionalidad = this.SEARCH_descrip_funcionalidad_validation();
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

	createForm_SHOWCURRENT(fila){
		this.dom.assign_property_value('class_contenido_titulo_form','class','text_contenido_titulo_form_funcionalidad_SHOWCURRENT');
		this.dom.colocar_contenido('contenedor_IU_form', this.manual_form_creation());
		this.dom.show_element('Div_IU_form','block');

		this.dom.rellenarvaloresform(fila);
		this.dom.colocartodosreadonly('form_iu');

		setLang();
	}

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

	

	
	mostrarcambioatributo(atributo, valorentrada){
		return valorentrada;
	}

	
	cambiarmostrarespecial(atributo, valorentrada){
		return this.mostrarcambioatributo(atributo, valorentrada);
	}

}
