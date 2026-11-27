/**
 * Clase de la entidad usuario.
 *
 * @file usuario_Class.js
 */

/**
 * Entidad usuario: interfaz de gestión (tabla, formularios ADD, EDIT, DELETE, SHOWCURRENT, SEARCH),
 * validaciones de campo y de submit por acción y formato especial de atributos en la tabla.
 *
 * @class
 * @extends AbstractEntidad
 */
class usuario extends AbstractEntidad{

	/**
	 * Crea la entidad usuario: nombre, columnas a mostrar, atributos con formato especial
	 * y clases de apoyo (dom, validaciones y acceso al back).
	 * Fuera del modo test muestra la gestión de la entidad, carga el formulario y hace un SEARCH inicial.
	 *
	 * @param {string|null} [esTest=null] 'test' para crearla en modo pruebas sin tocar la interfaz.
	 */
	constructor(esTest=null){

		super();

		this.nombreentidad = 'usuario';
		this.columnasamostrar = ['dni','usuario','id_rol'];
		
		this.mostrarespecial = ['id_rol'];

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
	 * Devuelve el HTML del formulario form_iu de usuario:
	 * por cada atributo, un label, el campo y un span/a para el mensaje de error.
	 *
	 * @returns {string} HTML del formulario.
	 */
	manual_form_creation(){
		var form_content = `
			<form id='form_iu' action="" method="POST" enctype="multipart/form-data" onsubmit="" class='formulario'>

				<label id="label_dni" class="label_dni">DNI</label>
				<input type='text' id='dni' name='dni'></input>
				<span id="span_error_dni"><a id="error_dni"></a></span>
				<br>

				<label id="label_usuario" class="label_usuario">Usuario</label>
				<input type='text' id='usuario' name='usuario'></input>
				<span id="span_error_usuario"><a id="error_usuario"></a></span>
				<br>

				<label id="label_contrasena" class="label_contrasena">Contraseña</label>
				<input type='password' id='contrasena' name='contrasena'></input>
				<span id="span_error_contrasena"><a id="error_contrasena"></a></span>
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
	 * Validación personalizada: comprueba que la letra del DNI corresponde con su número (módulo 23).
	 *
	 * @param {string} id Id del campo DNI.
	 * @returns {boolean} true si la letra es correcta.
	 */
	personalize_dni(id){
		var dni = this.dom.valor_campo(id);
		var letras = "TRWAGMYFPDXBNJZSQVHLCKE";
		var letra = letras.charAt(parseInt(dni, 10) % 23);
		return letra == dni.charAt(8);
	}

	

	/**
	 * Validación del campo dni para la acción ADD.
	 * Comprueba, en este orden: tamaño mínimo 9, tamaño máximo 9, formato `^[0-9]{8}[A-Z]$` y validación personalizada (personalize_dni).
	 * Marca el campo con error (y su código) o con éxito en el formulario.
	 *
	 * @returns {(boolean|string)} true si el valor es correcto o el código de error de la primera comprobación que falla.
	 */
	ADD_dni_validation(){
		if (!(this.validations.min_size('dni',9))){
			this.dom.mostrar_error_campo('dni','dni_min_size_ko');
			return "dni_min_size_ko";
		}
		if (!(this.validations.max_size('dni',9))){
			this.dom.mostrar_error_campo('dni','dni_max_size_ko');
			return "dni_max_size_ko";
		}
		if (!(this.validations.format('dni','^[0-9]{8}[A-Z]$'))){
			this.dom.mostrar_error_campo('dni','dni_format_ko');
			return "dni_format_ko";
		}
		if (!(this.personalize_dni('dni'))){
			this.dom.mostrar_error_campo('dni','dni_personalized_ko');
			return "dni_personalized_ko";
		}
		this.dom.mostrar_exito_campo('dni');
		return true;
	}

	/**
	 * Validación del campo usuario para la acción ADD.
	 * Comprueba, en este orden: tamaño mínimo 5, tamaño máximo 45 y formato `^[A-Za-z]+$`.
	 * Marca el campo con error (y su código) o con éxito en el formulario.
	 *
	 * @returns {(boolean|string)} true si el valor es correcto o el código de error de la primera comprobación que falla.
	 */
	ADD_usuario_validation(){
		if (!(this.validations.min_size('usuario',5))){
			this.dom.mostrar_error_campo('usuario','usuario_min_size_ko');
			return "usuario_min_size_ko";
		}
		if (!(this.validations.max_size('usuario',45))){
			this.dom.mostrar_error_campo('usuario','usuario_max_size_ko');
			return "usuario_max_size_ko";
		}
		if (!(this.validations.format('usuario','^[A-Za-z]+$'))){
			this.dom.mostrar_error_campo('usuario','usuario_format_ko');
			return "usuario_format_ko";
		}
		this.dom.mostrar_exito_campo('usuario');
		return true;
	}

	/**
	 * Validación del campo contrasena para la acción ADD.
	 * Comprueba, en este orden: tamaño mínimo 8, tamaño máximo 45 y formato `^[A-Za-z]+$`.
	 * Marca el campo con error (y su código) o con éxito en el formulario.
	 *
	 * @returns {(boolean|string)} true si el valor es correcto o el código de error de la primera comprobación que falla.
	 */
	ADD_contrasena_validation(){
		if (!(this.validations.min_size('contrasena',8))){
			this.dom.mostrar_error_campo('contrasena','contrasena_min_size_ko');
			return "contrasena_min_size_ko";
		}
		if (!(this.validations.max_size('contrasena',45))){
			this.dom.mostrar_error_campo('contrasena','contrasena_max_size_ko');
			return "contrasena_max_size_ko";
		}
		if (!(this.validations.format('contrasena','^[A-Za-z]+$'))){
			this.dom.mostrar_error_campo('contrasena','contrasena_format_ko');
			return "contrasena_format_ko";
		}
		this.dom.mostrar_exito_campo('contrasena');
		return true;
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
	 * Validación de submit para la acción ADD de usuario.
	 * Ejecuta la validación de cada campo (dni, usuario, contrasena, id_rol) y resume el resultado.
	 *
	 * @returns {(boolean|Object)} true si todos los campos son correctos; si no, objeto campo → resultado (true o código de error).
	 */
	ADD_submit_usuario(){
		var set_result = {};
		set_result.dni = this.ADD_dni_validation();
		set_result.usuario = this.ADD_usuario_validation();
		set_result.contrasena = this.ADD_contrasena_validation();
		set_result.id_rol = this.ADD_id_rol_validation();
		return this.resultado_submit(set_result);
	}

	

	/**
	 * Validación del campo dni para la acción EDIT.
	 * Aplica las mismas comprobaciones que en ADD (ADD_dni_validation).
	 *
	 * @returns {(boolean|string)} true si el valor es correcto o el código de error de la primera comprobación que falla.
	 */
	EDIT_dni_validation(){
		return this.ADD_dni_validation();
	}

	/**
	 * Validación del campo usuario para la acción EDIT.
	 * Aplica las mismas comprobaciones que en ADD (ADD_usuario_validation).
	 *
	 * @returns {(boolean|string)} true si el valor es correcto o el código de error de la primera comprobación que falla.
	 */
	EDIT_usuario_validation(){
		return this.ADD_usuario_validation();
	}

	/**
	 * Validación del campo contrasena para la acción EDIT.
	 * Aplica las mismas comprobaciones que en ADD (ADD_contrasena_validation).
	 *
	 * @returns {(boolean|string)} true si el valor es correcto o el código de error de la primera comprobación que falla.
	 */
	EDIT_contrasena_validation(){
		return this.ADD_contrasena_validation();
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
	 * Validación de submit para la acción EDIT de usuario.
	 * Ejecuta la validación de cada campo (dni, usuario, contrasena, id_rol) y resume el resultado.
	 *
	 * @returns {(boolean|Object)} true si todos los campos son correctos; si no, objeto campo → resultado (true o código de error).
	 */
	EDIT_submit_usuario(){
		var set_result = {};
		set_result.dni = this.EDIT_dni_validation();
		set_result.usuario = this.EDIT_usuario_validation();
		set_result.contrasena = this.EDIT_contrasena_validation();
		set_result.id_rol = this.EDIT_id_rol_validation();
		return this.resultado_submit(set_result);
	}

	

	/**
	 * Validación del campo dni para la acción SEARCH.
	 * Comprueba, en este orden: tamaño máximo 9 y formato `^[0-9A-Z]*$`.
	 * Marca el campo con error (y su código) o con éxito en el formulario.
	 *
	 * @returns {(boolean|string)} true si el valor es correcto o el código de error de la primera comprobación que falla.
	 */
	SEARCH_dni_validation(){
		if (!(this.validations.max_size('dni',9))){
			this.dom.mostrar_error_campo('dni','dni_max_size_ko');
			return "dni_max_size_ko";
		}
		if (!(this.validations.format('dni','^[0-9A-Z]*$'))){
			this.dom.mostrar_error_campo('dni','dni_format_ko');
			return "dni_format_ko";
		}
		this.dom.mostrar_exito_campo('dni');
		return true;
	}

	/**
	 * Validación del campo usuario para la acción SEARCH.
	 * Comprueba, en este orden: tamaño máximo 45 y formato `^[A-Za-z]*$`.
	 * Marca el campo con error (y su código) o con éxito en el formulario.
	 *
	 * @returns {(boolean|string)} true si el valor es correcto o el código de error de la primera comprobación que falla.
	 */
	SEARCH_usuario_validation(){
		if (!(this.validations.max_size('usuario',45))){
			this.dom.mostrar_error_campo('usuario','usuario_max_size_ko');
			return "usuario_max_size_ko";
		}
		if (!(this.validations.format('usuario','^[A-Za-z]*$'))){
			this.dom.mostrar_error_campo('usuario','usuario_format_ko');
			return "usuario_format_ko";
		}
		this.dom.mostrar_exito_campo('usuario');
		return true;
	}

	
	/**
	 * Validación del campo contrasena para la acción SEARCH.
	 * Este campo no se valida en SEARCH, así que siempre se considera correcto.
	 *
	 * @returns {boolean} Siempre true.
	 */
	SEARCH_contrasena_validation(){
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
	 * Validación de submit para la acción SEARCH de usuario.
	 * Ejecuta la validación de cada campo (dni, usuario, id_rol) y resume el resultado.
	 *
	 * @returns {(boolean|Object)} true si todos los campos son correctos; si no, objeto campo → resultado (true o código de error).
	 */
	SEARCH_submit_usuario(){
		var set_result = {};
		set_result.dni = this.SEARCH_dni_validation();
		set_result.usuario = this.SEARCH_usuario_validation();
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
	 * Pide al back todos los roles y rellena con ellos el select id_rol.
	 *
	 * @param {(string|number)} [valorseleccionado=''] Id del rol que debe quedar seleccionado.
	 * @returns {void}
	 */
	cargar_roles(valorseleccionado=''){
		this.access_functions.peticionBackGeneral('', 'rol', 'SEARCH')
		.then((respuesta) => {
			if (respuesta['code'] == 'RECORDSET_DATOS'){
				this.dom.rellenarselect('id_rol', respuesta['resource'], 'id_rol', 'rol_name', valorseleccionado);
			}
		});
	}

	
	/**
	 * Deja en el select id_rol solo el rol indicado (para DELETE y SHOWCURRENT)
	 * y completa su nombre consultando al back.
	 *
	 * @param {(string|number)} valor Id del rol.
	 * @returns {void}
	 */
	mostrar_rol_fijo(valor){
		this.dom.rellenarselect('id_rol', [{id_rol: valor, rol_name: ''}], 'id_rol', 'rol_name', valor, false);
		this.access_functions.peticionBackGeneral('', 'rol', 'SEARCH')
		.then((respuesta) => {
			if (respuesta['code'] == 'RECORDSET_DATOS'){
				var tupla = respuesta['resource'].filter(t => String(t.id_rol) == String(valor));
				if (tupla.length > 0){
					this.dom.rellenarselect('id_rol', tupla, 'id_rol', 'rol_name', valor, false);
				}
			}
		});
	}

	

	/**
	 * Crea y muestra el formulario de alta (ADD) de usuario con sus validaciones de campo y de submit.
	 * Carga los roles del back en el select id_rol.
	 *
	 * @returns {void}
	 */
	createForm_ADD(){
		this.dom.assign_property_value('class_contenido_titulo_form','class','text_contenido_titulo_form_usuario_ADD');
		this.dom.colocar_contenido('contenedor_IU_form', this.manual_form_creation());
		this.dom.show_element('Div_IU_form','block');

		this.dom.assign_property_value('form_iu','onsubmit','return entidad.dom.validarsubmit(entidad.ADD_submit_'+this.nombreentidad+'())');
		this.dom.assign_property_value('form_iu','action','javascript:entidad.ADD();');

		this.dom.colocarvalidaciones('form_iu','ADD');
		this.dom.colocarboton('ADD');

		this.cargar_roles();

		setLang();
	}

	/**
	 * Crea y muestra el formulario de edición (EDIT) de usuario relleno con los datos de la tupla.
	 * Carga los roles con el de la tupla seleccionado y deja dni en solo lectura.
	 *
	 * @param {Object} fila Datos de la tupla seleccionada en la tabla (atributo → valor).
	 * @returns {void}
	 */
	createForm_EDIT(fila){
		fila = this.normalizar_fila(fila);
		this.dom.assign_property_value('class_contenido_titulo_form','class','text_contenido_titulo_form_usuario_EDIT');
		this.dom.colocar_contenido('contenedor_IU_form', this.manual_form_creation());
		this.dom.show_element('Div_IU_form','block');

		this.dom.assign_property_value('form_iu','onsubmit','return entidad.dom.validarsubmit(entidad.EDIT_submit_'+this.nombreentidad+'())');
		this.dom.assign_property_value('form_iu','action','javascript:entidad.EDIT();');

		
		this.dom.rellenarselect('id_rol', [{id_rol: fila.id_rol, rol_name: ''}], 'id_rol', 'rol_name', fila.id_rol, false);
		this.dom.rellenarvaloresform(fila);
		this.cargar_roles(fila.id_rol);

		this.dom.colocarvalidaciones('form_iu','EDIT');

		
		this.dom.assign_property_value('dni','readonly','true');

		this.dom.colocarboton('EDIT');

		setLang();
	}

	/**
	 * Crea y muestra el formulario de borrado (DELETE) de usuario con los datos de la tupla en solo lectura.
	 * Oculta la contraseña y muestra solo el rol de la tupla.
	 *
	 * @param {Object} fila Datos de la tupla seleccionada en la tabla (atributo → valor).
	 * @returns {void}
	 */
	createForm_DELETE(fila){
		fila = this.normalizar_fila(fila);
		this.dom.assign_property_value('class_contenido_titulo_form','class','text_contenido_titulo_form_usuario_DELETE');
		this.dom.colocar_contenido('contenedor_IU_form', this.manual_form_creation());
		this.dom.show_element('Div_IU_form','block');

		this.dom.assign_property_value('form_iu','action','javascript:entidad.DELETE();');

		
		this.dom.hide_element_form('contrasena');

		this.dom.rellenarvaloresform(fila);
		this.mostrar_rol_fijo(fila.id_rol);
		this.dom.colocartodosreadonly('form_iu');
		this.dom.colocarboton('DELETE');

		setLang();
	}

	/**
	 * Muestra en solo lectura el detalle (SHOWCURRENT) de una tupla de usuario, sin botón de acción.
	 * Oculta la contraseña y muestra solo el rol de la tupla.
	 *
	 * @param {Object} fila Datos de la tupla seleccionada en la tabla (atributo → valor).
	 * @returns {void}
	 */
	createForm_SHOWCURRENT(fila){
		fila = this.normalizar_fila(fila);
		this.dom.assign_property_value('class_contenido_titulo_form','class','text_contenido_titulo_form_usuario_SHOWCURRENT');
		this.dom.colocar_contenido('contenedor_IU_form', this.manual_form_creation());
		this.dom.show_element('Div_IU_form','block');

		
		this.dom.hide_element_form('contrasena');

		this.dom.rellenarvaloresform(fila);
		this.mostrar_rol_fijo(fila.id_rol);
		this.dom.colocartodosreadonly('form_iu');

		setLang();
	}

	/**
	 * Crea y muestra el formulario de búsqueda (SEARCH) de usuario con sus validaciones de campo y de submit.
	 * Oculta la contraseña y carga los roles en el select id_rol.
	 *
	 * @returns {void}
	 */
	createForm_SEARCH(){
		this.dom.assign_property_value('class_contenido_titulo_form','class','text_contenido_titulo_form_usuario_SEARCH');
		this.dom.colocar_contenido('contenedor_IU_form', this.manual_form_creation());
		this.dom.show_element('Div_IU_form','block');

		this.dom.assign_property_value('form_iu','onsubmit','return entidad.dom.validarsubmit(entidad.SEARCH_submit_'+this.nombreentidad+'())');
		this.dom.assign_property_value('form_iu','action','javascript:entidad.SEARCH();');

		
		this.dom.hide_element_form('contrasena');

		this.dom.colocarvalidaciones('form_iu','SEARCH');
		this.dom.colocarboton('SEARCH');

		
		this.dom.rellenarselect('id_rol', [], 'id_rol', 'rol_name');
		this.cargar_roles();

		setLang();
	}

	

	
	/**
	 * Devuelve el valor de un atributo tal como se debe mostrar en la tabla.
	 * id_rol se muestra como 'id - nombre del rol'.
	 *
	 * @param {string} atributo Nombre del atributo.
	 * @param {*} valorentrada Valor recibido del back.
	 * @returns {string} Valor a mostrar.
	 */
	mostrarcambioatributo(atributo, valorentrada){
		switch(atributo){
			case 'id_rol':
				return this.dom.texto_clave('id_rol', valorentrada, 'rol_name');
			default:
				return valorentrada;
		}
	}

	
	/**
	 * Devuelve una copia de la fila con las claves foráneas reducidas a su id,
	 * porque el back puede devolverlas como objeto o array (id_rol).
	 *
	 * @param {Object} fila Datos de la tupla seleccionada en la tabla (atributo → valor).
	 * @returns {Object} Copia de la fila con las claves normalizadas.
	 */
	normalizar_fila(fila){
		var nueva = Object.assign({}, fila);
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
