/**
 * Clase de la entidad persona.
 *
 * @file persona_Class.js
 */

/**
 * Entidad persona: interfaz de gestión (tabla, formularios ADD, EDIT, DELETE, SHOWCURRENT, SEARCH),
 * validaciones de campo y de submit por acción y formato especial de atributos en la tabla.
 *
 * @class
 * @extends AbstractEntidad
 */
class persona extends AbstractEntidad{

	/**
	 * Crea la entidad persona: nombre, columnas a mostrar, atributos con formato especial
	 * y clases de apoyo (dom, validaciones y acceso al back).
	 * Fuera del modo test muestra la gestión de la entidad, carga el formulario y hace un SEARCH inicial.
	 *
	 * @param {string|null} [esTest=null] 'test' para crearla en modo pruebas sin tocar la interfaz.
	 */
	constructor(esTest=null){

		super();

		this.nombreentidad = 'persona';
		this.columnasamostrar = ['dni','nombre_persona','apellidos_persona','foto_persona'];
		this.mostrarespecial = ['foto_persona','fechaNacimiento_persona'];

		
		this.urlficheros = 'http://193.147.87.202/ET2/filesuploaded/files_foto_persona/';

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
	 * Devuelve el HTML del formulario form_iu de persona:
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

				<label id="label_nombre_persona" class="label_nombre_persona">Nombre</label>
				<input type='text' id='nombre_persona' name='nombre_persona'></input>
				<span id="span_error_nombre_persona"><a id="error_nombre_persona"></a></span>
				<br>

				<label id="label_apellidos_persona" class="label_apellidos_persona">Apellidos</label>
				<input type='text' id='apellidos_persona' name='apellidos_persona'></input>
				<span id="span_error_apellidos_persona"><a id="error_apellidos_persona"></a></span>
				<br>

				<label id="label_fechaNacimiento_persona" class="label_fechaNacimiento_persona">Fecha de nacimiento</label>
				<input type='text' id='fechaNacimiento_persona' name='fechaNacimiento_persona'></input>
				<span id="span_error_fechaNacimiento_persona"><a id="error_fechaNacimiento_persona"></a></span>
				<br>

				<label id="label_direccion_persona" class="label_direccion_persona">Dirección</label>
				<textarea rows="5" cols="33" id='direccion_persona' name='direccion_persona'></textarea>
				<span id="span_error_direccion_persona"><a id="error_direccion_persona"></a></span>
				<br>

				<label id="label_telefono_persona" class="label_telefono_persona">Teléfono</label>
				<input type='text' id='telefono_persona' name='telefono_persona'></input>
				<span id="span_error_telefono_persona"><a id="error_telefono_persona"></a></span>
				<br>

				<label id="label_email_persona" class="label_email_persona">Email</label>
				<input type='text' id='email_persona' name='email_persona'></input>
				<span id="span_error_email_persona"><a id="error_email_persona"></a></span>
				<br>

				<label id="label_foto_persona" class="label_foto_persona">Foto</label>
				<input type='text' id='foto_persona' name='foto_persona'></input>
				<span id="span_error_foto_persona"><a id="error_foto_persona"></a></span>
				<a id="link_foto_persona" href=""><img src="./iconos/FILE.png" /></a>
				<br>

				<label id="label_nuevo_foto_persona" class="label_nuevo_foto_persona">Nueva foto</label>
				<input type='file' id='nuevo_foto_persona' name='nuevo_foto_persona'></input>
				<span id="span_error_nuevo_foto_persona"><a id="error_nuevo_foto_persona"></a></span>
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
	 * Validación personalizada: comprueba que la fecha dd/mm/aaaa existe y no es posterior a hoy.
	 *
	 * @param {string} id Id del campo de fecha.
	 * @returns {boolean} true si la fecha es válida.
	 */
	personalize_fechaNacimiento_persona(id){
		var partes = this.dom.valor_campo(id).split('/');
		var dia = parseInt(partes[0], 10);
		var mes = parseInt(partes[1], 10);
		var anio = parseInt(partes[2], 10);
		var fecha = new Date(anio, mes-1, dia);
		var existe = (fecha.getFullYear() == anio) && (fecha.getMonth() == mes-1) && (fecha.getDate() == dia);
		var hoy = new Date();
		hoy.setHours(0,0,0,0);
		return existe && (fecha <= hoy);
	}

	/**
	 * Validación personalizada para SEARCH: si el valor es una fecha completa dd/mm/aaaa comprueba
	 * que exista; un valor parcial (búsqueda por fragmento) se acepta.
	 *
	 * @param {string} id Id del campo de fecha.
	 * @returns {boolean} true si es un fragmento o una fecha existente.
	 */
	personalize_fechaNacimiento_persona_busqueda(id){
		var valor = this.dom.valor_campo(id);
		if (!(/^[0-9]{1,2}\/[0-9]{1,2}\/[0-9]{4}$/.test(valor))){
			return true;
		}
		var partes = valor.split('/');
		var dia = parseInt(partes[0], 10);
		var mes = parseInt(partes[1], 10);
		var anio = parseInt(partes[2], 10);
		var fecha = new Date(anio, mes-1, dia);
		return (fecha.getFullYear() == anio) && (fecha.getMonth() == mes-1) && (fecha.getDate() == dia);
	}

	
	/**
	 * Validación personalizada: comprueba que el teléfono empieza por 6, 7, 8 o 9.
	 *
	 * @param {string} id Id del campo de teléfono.
	 * @returns {boolean} true si el prefijo es válido.
	 */
	personalize_telefono_persona(id){
		var telefono = this.dom.valor_campo(id);
		return /^[6789]/.test(telefono);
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
	 * Validación del campo nombre_persona para la acción ADD.
	 * Comprueba, en este orden: tamaño mínimo 2, tamaño máximo 45 y formato `^[A-Za-zñÑáéíóúÁÉÍÓÚüÜ .-]+$`.
	 * Marca el campo con error (y su código) o con éxito en el formulario.
	 *
	 * @returns {(boolean|string)} true si el valor es correcto o el código de error de la primera comprobación que falla.
	 */
	ADD_nombre_persona_validation(){
		if (!(this.validations.min_size('nombre_persona',2))){
			this.dom.mostrar_error_campo('nombre_persona','nombre_persona_min_size_ko');
			return "nombre_persona_min_size_ko";
		}
		if (!(this.validations.max_size('nombre_persona',45))){
			this.dom.mostrar_error_campo('nombre_persona','nombre_persona_max_size_ko');
			return "nombre_persona_max_size_ko";
		}
		if (!(this.validations.format('nombre_persona','^[A-Za-zñÑáéíóúÁÉÍÓÚüÜ .-]+$'))){
			this.dom.mostrar_error_campo('nombre_persona','nombre_persona_format_ko');
			return "nombre_persona_format_ko";
		}
		this.dom.mostrar_exito_campo('nombre_persona');
		return true;
	}

	/**
	 * Validación del campo apellidos_persona para la acción ADD.
	 * Comprueba, en este orden: tamaño mínimo 3, tamaño máximo 100 y formato `^[A-Za-zñÑáéíóúÁÉÍÓÚüÜ .-]+$`.
	 * Marca el campo con error (y su código) o con éxito en el formulario.
	 *
	 * @returns {(boolean|string)} true si el valor es correcto o el código de error de la primera comprobación que falla.
	 */
	ADD_apellidos_persona_validation(){
		if (!(this.validations.min_size('apellidos_persona',3))){
			this.dom.mostrar_error_campo('apellidos_persona','apellidos_persona_min_size_ko');
			return "apellidos_persona_min_size_ko";
		}
		if (!(this.validations.max_size('apellidos_persona',100))){
			this.dom.mostrar_error_campo('apellidos_persona','apellidos_persona_max_size_ko');
			return "apellidos_persona_max_size_ko";
		}
		if (!(this.validations.format('apellidos_persona','^[A-Za-zñÑáéíóúÁÉÍÓÚüÜ .-]+$'))){
			this.dom.mostrar_error_campo('apellidos_persona','apellidos_persona_format_ko');
			return "apellidos_persona_format_ko";
		}
		this.dom.mostrar_exito_campo('apellidos_persona');
		return true;
	}

	/**
	 * Validación del campo fechaNacimiento_persona para la acción ADD.
	 * Comprueba, en este orden: formato `^[0-9]{2}/[0-9]{2}/[0-9]{4}$` y validación personalizada (personalize_fechaNacimiento_persona).
	 * Marca el campo con error (y su código) o con éxito en el formulario.
	 *
	 * @returns {(boolean|string)} true si el valor es correcto o el código de error de la primera comprobación que falla.
	 */
	ADD_fechaNacimiento_persona_validation(){
		if (!(this.validations.format('fechaNacimiento_persona','^[0-9]{2}/[0-9]{2}/[0-9]{4}$'))){
			this.dom.mostrar_error_campo('fechaNacimiento_persona','fechaNacimiento_persona_format_ko');
			return "fechaNacimiento_persona_format_ko";
		}
		if (!(this.personalize_fechaNacimiento_persona('fechaNacimiento_persona'))){
			this.dom.mostrar_error_campo('fechaNacimiento_persona','fechaNacimiento_persona_personalized_ko');
			return "fechaNacimiento_persona_personalized_ko";
		}
		this.dom.mostrar_exito_campo('fechaNacimiento_persona');
		return true;
	}

	/**
	 * Validación del campo direccion_persona para la acción ADD.
	 * Comprueba, en este orden: tamaño mínimo 10, tamaño máximo 200 y formato `^[A-Za-z0-9ñÑáéíóúÁÉÍÓÚüÜ .;/-]+$`.
	 * Marca el campo con error (y su código) o con éxito en el formulario.
	 *
	 * @returns {(boolean|string)} true si el valor es correcto o el código de error de la primera comprobación que falla.
	 */
	ADD_direccion_persona_validation(){
		if (!(this.validations.min_size('direccion_persona',10))){
			this.dom.mostrar_error_campo('direccion_persona','direccion_persona_min_size_ko');
			return "direccion_persona_min_size_ko";
		}
		if (!(this.validations.max_size('direccion_persona',200))){
			this.dom.mostrar_error_campo('direccion_persona','direccion_persona_max_size_ko');
			return "direccion_persona_max_size_ko";
		}
		if (!(this.validations.format('direccion_persona','^[A-Za-z0-9ñÑáéíóúÁÉÍÓÚüÜ .;/-]+$'))){
			this.dom.mostrar_error_campo('direccion_persona','direccion_persona_format_ko');
			return "direccion_persona_format_ko";
		}
		this.dom.mostrar_exito_campo('direccion_persona');
		return true;
	}

	/**
	 * Validación del campo telefono_persona para la acción ADD.
	 * Comprueba, en este orden: tamaño mínimo 9, tamaño máximo 9, formato `^[0-9]+$` y validación personalizada (personalize_telefono_persona).
	 * Marca el campo con error (y su código) o con éxito en el formulario.
	 *
	 * @returns {(boolean|string)} true si el valor es correcto o el código de error de la primera comprobación que falla.
	 */
	ADD_telefono_persona_validation(){
		if (!(this.validations.min_size('telefono_persona',9))){
			this.dom.mostrar_error_campo('telefono_persona','telefono_persona_min_size_ko');
			return "telefono_persona_min_size_ko";
		}
		if (!(this.validations.max_size('telefono_persona',9))){
			this.dom.mostrar_error_campo('telefono_persona','telefono_persona_max_size_ko');
			return "telefono_persona_max_size_ko";
		}
		if (!(this.validations.format('telefono_persona','^[0-9]+$'))){
			this.dom.mostrar_error_campo('telefono_persona','telefono_persona_format_ko');
			return "telefono_persona_format_ko";
		}
		if (!(this.personalize_telefono_persona('telefono_persona'))){
			this.dom.mostrar_error_campo('telefono_persona','telefono_persona_personalized_ko');
			return "telefono_persona_personalized_ko";
		}
		this.dom.mostrar_exito_campo('telefono_persona');
		return true;
	}

	/**
	 * Validación del campo email_persona para la acción ADD.
	 * Comprueba, en este orden: tamaño mínimo 6, tamaño máximo 45 y formato `^[A-Za-z0-9._-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$`.
	 * Marca el campo con error (y su código) o con éxito en el formulario.
	 *
	 * @returns {(boolean|string)} true si el valor es correcto o el código de error de la primera comprobación que falla.
	 */
	ADD_email_persona_validation(){
		if (!(this.validations.min_size('email_persona',6))){
			this.dom.mostrar_error_campo('email_persona','email_persona_min_size_ko');
			return "email_persona_min_size_ko";
		}
		if (!(this.validations.max_size('email_persona',45))){
			this.dom.mostrar_error_campo('email_persona','email_persona_max_size_ko');
			return "email_persona_max_size_ko";
		}
		if (!(this.validations.format('email_persona','^[A-Za-z0-9._-]+@[A-Za-z0-9.-]+\\.[A-Za-z]{2,}$'))){
			this.dom.mostrar_error_campo('email_persona','email_persona_format_ko');
			return "email_persona_format_ko";
		}
		this.dom.mostrar_exito_campo('email_persona');
		return true;
	}

	/**
	 * Validación del campo foto_persona para la acción ADD.
	 * Comprueba, en este orden: tamaño mínimo 3, tamaño máximo 15 y formato `^[A-Za-z.]+$`.
	 * Marca el campo con error (y su código) o con éxito en el formulario.
	 *
	 * @returns {(boolean|string)} true si el valor es correcto o el código de error de la primera comprobación que falla.
	 */
	ADD_foto_persona_validation(){
		if (!(this.validations.min_size('foto_persona',3))){
			this.dom.mostrar_error_campo('foto_persona','foto_persona_min_size_ko');
			return "foto_persona_min_size_ko";
		}
		if (!(this.validations.max_size('foto_persona',15))){
			this.dom.mostrar_error_campo('foto_persona','foto_persona_max_size_ko');
			return "foto_persona_max_size_ko";
		}
		if (!(this.validations.format('foto_persona','^[A-Za-z.]+$'))){
			this.dom.mostrar_error_campo('foto_persona','foto_persona_format_ko');
			return "foto_persona_format_ko";
		}
		this.dom.mostrar_exito_campo('foto_persona');
		return true;
	}

	/**
	 * Validación del campo nuevo_foto_persona para la acción ADD.
	 * Comprueba, en este orden: que se haya seleccionado un fichero y tipo, formato del nombre y tamaño del fichero (comprobar_fichero_foto).
	 * Marca el campo con error (y su código) o con éxito en el formulario.
	 *
	 * @returns {(boolean|string)} true si el valor es correcto o el código de error de la primera comprobación que falla.
	 */
	ADD_nuevo_foto_persona_validation(){
		if (!(this.validations.exist_file('nuevo_foto_persona'))){
			this.dom.mostrar_error_campo('nuevo_foto_persona','nuevo_foto_persona_exist_file_ko');
			return "nuevo_foto_persona_exist_file_ko";
		}
		return this.comprobar_fichero_foto();
	}

	
	/**
	 * Comprueba el fichero de nuevo_foto_persona: tipo image/jpeg, nombre de 3 a 15 letras o puntos
	 * y tamaño máximo 2 MB. Marca el campo con error o éxito.
	 *
	 * @returns {(boolean|string)} true si es correcto o el código de error.
	 */
	comprobar_fichero_foto(){
		if (!(this.validations.type_file('nuevo_foto_persona',['image/jpeg']))){
			this.dom.mostrar_error_campo('nuevo_foto_persona','nuevo_foto_persona_type_file_ko');
			return "nuevo_foto_persona_type_file_ko";
		}
		if (!(this.validations.format_name_file('nuevo_foto_persona','^[A-Za-z.]{3,15}$'))){
			this.dom.mostrar_error_campo('nuevo_foto_persona','nuevo_foto_persona_format_name_file_ko');
			return "nuevo_foto_persona_format_name_file_ko";
		}
		if (!(this.validations.max_size_file('nuevo_foto_persona',2097152))){
			this.dom.mostrar_error_campo('nuevo_foto_persona','nuevo_foto_persona_max_size_file_ko');
			return "nuevo_foto_persona_max_size_file_ko";
		}
		this.dom.mostrar_exito_campo('nuevo_foto_persona');
		return true;
	}

	
	/**
	 * Validación de submit para la acción ADD de persona.
	 * Ejecuta la validación de cada campo (dni, nombre_persona, apellidos_persona, fechaNacimiento_persona, direccion_persona, telefono_persona, email_persona, nuevo_foto_persona) y resume el resultado.
	 *
	 * @returns {(boolean|Object)} true si todos los campos son correctos; si no, objeto campo → resultado (true o código de error).
	 */
	ADD_submit_persona(){
		var set_result = {};
		set_result.dni = this.ADD_dni_validation();
		set_result.nombre_persona = this.ADD_nombre_persona_validation();
		set_result.apellidos_persona = this.ADD_apellidos_persona_validation();
		set_result.fechaNacimiento_persona = this.ADD_fechaNacimiento_persona_validation();
		set_result.direccion_persona = this.ADD_direccion_persona_validation();
		set_result.telefono_persona = this.ADD_telefono_persona_validation();
		set_result.email_persona = this.ADD_email_persona_validation();
		set_result.nuevo_foto_persona = this.ADD_nuevo_foto_persona_validation();
		return this.resultado_submit(set_result);
	}

	

	/**
	 * Validación del campo dni para la acción EDIT.
	 * Aplica las mismas comprobaciones que en ADD (ADD_dni_validation).
	 *
	 * @returns {(boolean|string)} true si el valor es correcto o el código de error de la primera comprobación que falla.
	 */
	EDIT_dni_validation(){ return this.ADD_dni_validation(); }
	/**
	 * Validación del campo nombre_persona para la acción EDIT.
	 * Aplica las mismas comprobaciones que en ADD (ADD_nombre_persona_validation).
	 *
	 * @returns {(boolean|string)} true si el valor es correcto o el código de error de la primera comprobación que falla.
	 */
	EDIT_nombre_persona_validation(){ return this.ADD_nombre_persona_validation(); }
	/**
	 * Validación del campo apellidos_persona para la acción EDIT.
	 * Aplica las mismas comprobaciones que en ADD (ADD_apellidos_persona_validation).
	 *
	 * @returns {(boolean|string)} true si el valor es correcto o el código de error de la primera comprobación que falla.
	 */
	EDIT_apellidos_persona_validation(){ return this.ADD_apellidos_persona_validation(); }
	/**
	 * Validación del campo fechaNacimiento_persona para la acción EDIT.
	 * Aplica las mismas comprobaciones que en ADD (ADD_fechaNacimiento_persona_validation).
	 *
	 * @returns {(boolean|string)} true si el valor es correcto o el código de error de la primera comprobación que falla.
	 */
	EDIT_fechaNacimiento_persona_validation(){ return this.ADD_fechaNacimiento_persona_validation(); }
	/**
	 * Validación del campo direccion_persona para la acción EDIT.
	 * Aplica las mismas comprobaciones que en ADD (ADD_direccion_persona_validation).
	 *
	 * @returns {(boolean|string)} true si el valor es correcto o el código de error de la primera comprobación que falla.
	 */
	EDIT_direccion_persona_validation(){ return this.ADD_direccion_persona_validation(); }
	/**
	 * Validación del campo telefono_persona para la acción EDIT.
	 * Aplica las mismas comprobaciones que en ADD (ADD_telefono_persona_validation).
	 *
	 * @returns {(boolean|string)} true si el valor es correcto o el código de error de la primera comprobación que falla.
	 */
	EDIT_telefono_persona_validation(){ return this.ADD_telefono_persona_validation(); }
	/**
	 * Validación del campo email_persona para la acción EDIT.
	 * Aplica las mismas comprobaciones que en ADD (ADD_email_persona_validation).
	 *
	 * @returns {(boolean|string)} true si el valor es correcto o el código de error de la primera comprobación que falla.
	 */
	EDIT_email_persona_validation(){ return this.ADD_email_persona_validation(); }
	/**
	 * Validación del campo foto_persona para la acción EDIT.
	 * Aplica las mismas comprobaciones que en ADD (ADD_foto_persona_validation).
	 *
	 * @returns {(boolean|string)} true si el valor es correcto o el código de error de la primera comprobación que falla.
	 */
	EDIT_foto_persona_validation(){ return this.ADD_foto_persona_validation(); }

	
	/**
	 * Validación del campo nuevo_foto_persona para la acción EDIT.
	 * El fichero es opcional: si no se selecciona ninguno es correcto (se mantiene el actual);
	 * si se selecciona, se comprueban tipo, formato del nombre y tamaño (comprobar_fichero_foto).
	 * Marca el campo con error o éxito en el formulario.
	 *
	 * @returns {(boolean|string)} true si el valor es correcto o el código de error de la primera comprobación que falla.
	 */
	EDIT_nuevo_foto_persona_validation(){
		if (!(this.validations.exist_file('nuevo_foto_persona'))){
			this.dom.mostrar_exito_campo('nuevo_foto_persona');
			return true;
		}
		return this.comprobar_fichero_foto();
	}

	
	/**
	 * Validación de submit para la acción EDIT de persona.
	 * Ejecuta la validación de cada campo (dni, nombre_persona, apellidos_persona, fechaNacimiento_persona, direccion_persona, telefono_persona, email_persona, nuevo_foto_persona) y resume el resultado.
	 *
	 * @returns {(boolean|Object)} true si todos los campos son correctos; si no, objeto campo → resultado (true o código de error).
	 */
	EDIT_submit_persona(){
		var set_result = {};
		set_result.dni = this.EDIT_dni_validation();
		set_result.nombre_persona = this.EDIT_nombre_persona_validation();
		set_result.apellidos_persona = this.EDIT_apellidos_persona_validation();
		set_result.fechaNacimiento_persona = this.EDIT_fechaNacimiento_persona_validation();
		set_result.direccion_persona = this.EDIT_direccion_persona_validation();
		set_result.telefono_persona = this.EDIT_telefono_persona_validation();
		set_result.email_persona = this.EDIT_email_persona_validation();
		set_result.nuevo_foto_persona = this.EDIT_nuevo_foto_persona_validation();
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
	 * Validación del campo nombre_persona para la acción SEARCH.
	 * Comprueba, en este orden: tamaño máximo 45 y formato `^[A-Za-zñÑáéíóúÁÉÍÓÚüÜ .-]*$`.
	 * Marca el campo con error (y su código) o con éxito en el formulario.
	 *
	 * @returns {(boolean|string)} true si el valor es correcto o el código de error de la primera comprobación que falla.
	 */
	SEARCH_nombre_persona_validation(){
		if (!(this.validations.max_size('nombre_persona',45))){
			this.dom.mostrar_error_campo('nombre_persona','nombre_persona_max_size_ko');
			return "nombre_persona_max_size_ko";
		}
		if (!(this.validations.format('nombre_persona','^[A-Za-zñÑáéíóúÁÉÍÓÚüÜ .-]*$'))){
			this.dom.mostrar_error_campo('nombre_persona','nombre_persona_format_ko');
			return "nombre_persona_format_ko";
		}
		this.dom.mostrar_exito_campo('nombre_persona');
		return true;
	}

	/**
	 * Validación del campo apellidos_persona para la acción SEARCH.
	 * Comprueba, en este orden: tamaño máximo 100 y formato `^[A-Za-zñÑáéíóúÁÉÍÓÚüÜ .-]*$`.
	 * Marca el campo con error (y su código) o con éxito en el formulario.
	 *
	 * @returns {(boolean|string)} true si el valor es correcto o el código de error de la primera comprobación que falla.
	 */
	SEARCH_apellidos_persona_validation(){
		if (!(this.validations.max_size('apellidos_persona',100))){
			this.dom.mostrar_error_campo('apellidos_persona','apellidos_persona_max_size_ko');
			return "apellidos_persona_max_size_ko";
		}
		if (!(this.validations.format('apellidos_persona','^[A-Za-zñÑáéíóúÁÉÍÓÚüÜ .-]*$'))){
			this.dom.mostrar_error_campo('apellidos_persona','apellidos_persona_format_ko');
			return "apellidos_persona_format_ko";
		}
		this.dom.mostrar_exito_campo('apellidos_persona');
		return true;
	}

	/**
	 * Validación del campo fechaNacimiento_persona para la acción SEARCH.
	 * Comprueba, en este orden: tamaño máximo 10, formato `^[0-9/]*$` y validación personalizada (personalize_fechaNacimiento_persona_busqueda).
	 * Marca el campo con error (y su código) o con éxito en el formulario.
	 *
	 * @returns {(boolean|string)} true si el valor es correcto o el código de error de la primera comprobación que falla.
	 */
	SEARCH_fechaNacimiento_persona_validation(){
		if (!(this.validations.max_size('fechaNacimiento_persona',10))){
			this.dom.mostrar_error_campo('fechaNacimiento_persona','fechaNacimiento_persona_max_size_ko');
			return "fechaNacimiento_persona_max_size_ko";
		}
		if (!(this.validations.format('fechaNacimiento_persona','^[0-9/]*$'))){
			this.dom.mostrar_error_campo('fechaNacimiento_persona','fechaNacimiento_persona_format_ko');
			return "fechaNacimiento_persona_format_ko";
		}
		if (!(this.personalize_fechaNacimiento_persona_busqueda('fechaNacimiento_persona'))){
			this.dom.mostrar_error_campo('fechaNacimiento_persona','fechaNacimiento_persona_personalized_ko');
			return "fechaNacimiento_persona_personalized_ko";
		}
		this.dom.mostrar_exito_campo('fechaNacimiento_persona');
		return true;
	}

	/**
	 * Validación del campo direccion_persona para la acción SEARCH.
	 * Comprueba, en este orden: tamaño máximo 200 y formato `^[A-Za-z0-9ñÑáéíóúÁÉÍÓÚüÜ .;/-]*$`.
	 * Marca el campo con error (y su código) o con éxito en el formulario.
	 *
	 * @returns {(boolean|string)} true si el valor es correcto o el código de error de la primera comprobación que falla.
	 */
	SEARCH_direccion_persona_validation(){
		if (!(this.validations.max_size('direccion_persona',200))){
			this.dom.mostrar_error_campo('direccion_persona','direccion_persona_max_size_ko');
			return "direccion_persona_max_size_ko";
		}
		if (!(this.validations.format('direccion_persona','^[A-Za-z0-9ñÑáéíóúÁÉÍÓÚüÜ .;/-]*$'))){
			this.dom.mostrar_error_campo('direccion_persona','direccion_persona_format_ko');
			return "direccion_persona_format_ko";
		}
		this.dom.mostrar_exito_campo('direccion_persona');
		return true;
	}

	/**
	 * Validación del campo telefono_persona para la acción SEARCH.
	 * Comprueba, en este orden: tamaño máximo 9 y formato `^[0-9]*$`.
	 * Marca el campo con error (y su código) o con éxito en el formulario.
	 *
	 * @returns {(boolean|string)} true si el valor es correcto o el código de error de la primera comprobación que falla.
	 */
	SEARCH_telefono_persona_validation(){
		if (!(this.validations.max_size('telefono_persona',9))){
			this.dom.mostrar_error_campo('telefono_persona','telefono_persona_max_size_ko');
			return "telefono_persona_max_size_ko";
		}
		if (!(this.validations.format('telefono_persona','^[0-9]*$'))){
			this.dom.mostrar_error_campo('telefono_persona','telefono_persona_format_ko');
			return "telefono_persona_format_ko";
		}
		this.dom.mostrar_exito_campo('telefono_persona');
		return true;
	}

	/**
	 * Validación del campo email_persona para la acción SEARCH.
	 * Comprueba, en este orden: tamaño máximo 45 y formato `^[A-Za-z0-9@._-]*$`.
	 * Marca el campo con error (y su código) o con éxito en el formulario.
	 *
	 * @returns {(boolean|string)} true si el valor es correcto o el código de error de la primera comprobación que falla.
	 */
	SEARCH_email_persona_validation(){
		if (!(this.validations.max_size('email_persona',45))){
			this.dom.mostrar_error_campo('email_persona','email_persona_max_size_ko');
			return "email_persona_max_size_ko";
		}
		if (!(this.validations.format('email_persona','^[A-Za-z0-9@._-]*$'))){
			this.dom.mostrar_error_campo('email_persona','email_persona_format_ko');
			return "email_persona_format_ko";
		}
		this.dom.mostrar_exito_campo('email_persona');
		return true;
	}

	/**
	 * Validación del campo foto_persona para la acción SEARCH.
	 * Comprueba, en este orden: tamaño máximo 15 y formato `^[A-Za-z.]*$`.
	 * Marca el campo con error (y su código) o con éxito en el formulario.
	 *
	 * @returns {(boolean|string)} true si el valor es correcto o el código de error de la primera comprobación que falla.
	 */
	SEARCH_foto_persona_validation(){
		if (!(this.validations.max_size('foto_persona',15))){
			this.dom.mostrar_error_campo('foto_persona','foto_persona_max_size_ko');
			return "foto_persona_max_size_ko";
		}
		if (!(this.validations.format('foto_persona','^[A-Za-z.]*$'))){
			this.dom.mostrar_error_campo('foto_persona','foto_persona_format_ko');
			return "foto_persona_format_ko";
		}
		this.dom.mostrar_exito_campo('foto_persona');
		return true;
	}

	
	/**
	 * Validación del campo nuevo_foto_persona para la acción SEARCH.
	 * Este campo no se valida en SEARCH, así que siempre se considera correcto.
	 *
	 * @returns {boolean} Siempre true.
	 */
	SEARCH_nuevo_foto_persona_validation(){
		return true;
	}

	/**
	 * Validación de submit para la acción SEARCH de persona.
	 * Ejecuta la validación de cada campo (dni, nombre_persona, apellidos_persona, fechaNacimiento_persona, direccion_persona, telefono_persona, email_persona, foto_persona) y resume el resultado.
	 *
	 * @returns {(boolean|Object)} true si todos los campos son correctos; si no, objeto campo → resultado (true o código de error).
	 */
	SEARCH_submit_persona(){
		var set_result = {};
		set_result.dni = this.SEARCH_dni_validation();
		set_result.nombre_persona = this.SEARCH_nombre_persona_validation();
		set_result.apellidos_persona = this.SEARCH_apellidos_persona_validation();
		set_result.fechaNacimiento_persona = this.SEARCH_fechaNacimiento_persona_validation();
		set_result.direccion_persona = this.SEARCH_direccion_persona_validation();
		set_result.telefono_persona = this.SEARCH_telefono_persona_validation();
		set_result.email_persona = this.SEARCH_email_persona_validation();
		set_result.foto_persona = this.SEARCH_foto_persona_validation();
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
	 * Crea y muestra el formulario de alta (ADD) de persona con sus validaciones de campo y de submit.
	 * Oculta foto_persona y su enlace (el nombre lo pone el back al subir nuevo_foto_persona).
	 *
	 * @returns {void}
	 */
	createForm_ADD(){
		this.dom.assign_property_value('class_contenido_titulo_form','class','text_contenido_titulo_form_persona_ADD');
		this.dom.colocar_contenido('contenedor_IU_form', this.manual_form_creation());
		this.dom.show_element('Div_IU_form','block');

		this.dom.assign_property_value('form_iu','onsubmit','return entidad.dom.validarsubmit(entidad.ADD_submit_'+this.nombreentidad+'())');
		this.dom.assign_property_value('form_iu','action','javascript:entidad.ADD();');

		
		this.dom.hide_element_form('foto_persona');
		this.dom.hide_element('link_foto_persona');

		this.dom.colocarvalidaciones('form_iu','ADD');
		this.dom.colocarboton('ADD');

		setLang();
	}

	/**
	 * Crea y muestra el formulario de edición (EDIT) de persona relleno con los datos de la tupla.
	 * Pone el enlace a la foto actual, convierte la fecha a dd/mm/aaaa y deja dni y foto_persona en solo lectura.
	 *
	 * @param {Object} fila Datos de la tupla seleccionada en la tabla (atributo → valor).
	 * @returns {void}
	 */
	createForm_EDIT(fila){
		this.dom.assign_property_value('class_contenido_titulo_form','class','text_contenido_titulo_form_persona_EDIT');
		this.dom.colocar_contenido('contenedor_IU_form', this.manual_form_creation());
		this.dom.show_element('Div_IU_form','block');

		this.dom.assign_property_value('form_iu','onsubmit','return entidad.dom.validarsubmit(entidad.EDIT_submit_'+this.nombreentidad+'())');
		this.dom.assign_property_value('form_iu','action','javascript:entidad.EDIT();');

		this.dom.assign_property_value('link_foto_persona','href',this.urlficheros+fila.foto_persona);

		fila.fechaNacimiento_persona = this.cambiarformatoFecha(fila.fechaNacimiento_persona);
		this.dom.rellenarvaloresform(fila);

		this.dom.colocarvalidaciones('form_iu','EDIT');

		
		this.dom.assign_property_value('dni','readonly','true');
		this.dom.assign_property_value('foto_persona','readonly','true');

		this.dom.colocarboton('EDIT');

		setLang();
	}

	/**
	 * Crea y muestra el formulario de borrado (DELETE) de persona con los datos de la tupla en solo lectura.
	 * Oculta nuevo_foto_persona y pone el enlace a la foto actual.
	 *
	 * @param {Object} fila Datos de la tupla seleccionada en la tabla (atributo → valor).
	 * @returns {void}
	 */
	createForm_DELETE(fila){
		this.dom.assign_property_value('class_contenido_titulo_form','class','text_contenido_titulo_form_persona_DELETE');
		this.dom.colocar_contenido('contenedor_IU_form', this.manual_form_creation());
		this.dom.show_element('Div_IU_form','block');

		this.dom.assign_property_value('form_iu','action','javascript:entidad.DELETE();');

		this.dom.hide_element_form('nuevo_foto_persona');
		this.dom.assign_property_value('link_foto_persona','href',this.urlficheros+fila.foto_persona);

		fila.fechaNacimiento_persona = this.cambiarformatoFecha(fila.fechaNacimiento_persona);
		this.dom.rellenarvaloresform(fila);

		this.dom.colocartodosreadonly('form_iu');
		this.dom.colocarboton('DELETE');

		setLang();
	}

	/**
	 * Muestra en solo lectura el detalle (SHOWCURRENT) de una tupla de persona, sin botón de acción.
	 * Oculta nuevo_foto_persona y pone el enlace a la foto actual.
	 *
	 * @param {Object} fila Datos de la tupla seleccionada en la tabla (atributo → valor).
	 * @returns {void}
	 */
	createForm_SHOWCURRENT(fila){
		this.dom.assign_property_value('class_contenido_titulo_form','class','text_contenido_titulo_form_persona_SHOWCURRENT');
		this.dom.colocar_contenido('contenedor_IU_form', this.manual_form_creation());
		this.dom.show_element('Div_IU_form','block');

		this.dom.hide_element_form('nuevo_foto_persona');
		this.dom.assign_property_value('link_foto_persona','href',this.urlficheros+fila.foto_persona);

		fila.fechaNacimiento_persona = this.cambiarformatoFecha(fila.fechaNacimiento_persona);
		this.dom.rellenarvaloresform(fila);

		this.dom.colocartodosreadonly('form_iu');

		setLang();
	}

	/**
	 * Crea y muestra el formulario de búsqueda (SEARCH) de persona con sus validaciones de campo y de submit.
	 * Oculta nuevo_foto_persona y el enlace a la foto.
	 *
	 * @returns {void}
	 */
	createForm_SEARCH(){
		this.dom.assign_property_value('class_contenido_titulo_form','class','text_contenido_titulo_form_persona_SEARCH');
		this.dom.colocar_contenido('contenedor_IU_form', this.manual_form_creation());
		this.dom.show_element('Div_IU_form','block');

		this.dom.assign_property_value('form_iu','onsubmit','return entidad.dom.validarsubmit(entidad.SEARCH_submit_'+this.nombreentidad+'())');
		this.dom.assign_property_value('form_iu','action','javascript:entidad.SEARCH();');

		
		this.dom.hide_element_form('nuevo_foto_persona');
		this.dom.hide_element('link_foto_persona');

		this.dom.colocarvalidaciones('form_iu','SEARCH');
		this.dom.colocarboton('SEARCH');

		setLang();
	}

	

	
	/**
	 * Convierte una fecha aaaa-mm-dd (formato del back) a dd/mm/aaaa. Si no tiene ese formato la devuelve igual.
	 *
	 * @param {string} stringfecha Fecha a convertir.
	 * @returns {string} Fecha en formato dd/mm/aaaa.
	 */
	cambiarformatoFecha(stringfecha){
		if ((typeof stringfecha !== 'string') || (stringfecha.indexOf('-') == -1)){
			return stringfecha;
		}
		var elementos = stringfecha.split('-');
		return elementos[2]+'/'+elementos[1]+'/'+elementos[0];
	}

	
	/**
	 * Devuelve el valor de un atributo tal como se debe mostrar en la tabla.
	 * foto_persona pasa a ser un enlace al fichero y fechaNacimiento_persona se muestra como dd/mm/aaaa.
	 *
	 * @param {string} atributo Nombre del atributo.
	 * @param {*} valorentrada Valor recibido del back.
	 * @returns {string} Valor a mostrar.
	 */
	mostrarcambioatributo(atributo, valorentrada){
		switch(atributo){
			case 'foto_persona':
				return `<a href='`+this.urlficheros+valorentrada+`'>`+valorentrada+`</a>`;
			case 'fechaNacimiento_persona':
				return this.cambiarformatoFecha(valorentrada);
			default:
				return valorentrada;
		}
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
