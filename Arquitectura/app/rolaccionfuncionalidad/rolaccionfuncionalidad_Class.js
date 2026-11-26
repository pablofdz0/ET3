class rolaccionfuncionalidad extends AbstractEntidad{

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

	SEARCH_submit_rolaccionfuncionalidad(){
		var set_result = {};
		set_result.id_funcionalidad = this.SEARCH_id_funcionalidad_validation();
		set_result.id_accion = this.SEARCH_id_accion_validation();
		set_result.id_rol = this.SEARCH_id_rol_validation();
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

	
	fijar_claves(fila){
		this.dom.rellenarselect('id_funcionalidad', [{id_funcionalidad: fila.id_funcionalidad, nombre_funcionalidad: ''}], 'id_funcionalidad', 'nombre_funcionalidad', fila.id_funcionalidad, false);
		this.dom.rellenarselect('id_accion', [{id_accion: fila.id_accion, nombre_accion: ''}], 'id_accion', 'nombre_accion', fila.id_accion, false);
		this.cargar_select('id_funcionalidad', 'funcionalidad', 'nombre_funcionalidad', fila.id_funcionalidad, true);
		this.cargar_select('id_accion', 'accion', 'nombre_accion', fila.id_accion, true);
		this.dom.rellenarselect('id_rol', [{id_rol: fila.id_rol, rol_name: ''}], 'id_rol', 'rol_name', fila.id_rol, false);
		this.cargar_select('id_rol', 'rol', 'rol_name', fila.id_rol, true);
	}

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

	

	
	crearTablaDatos(datos, mostrarespecial){
		super.crearTablaDatos(datos, mostrarespecial);
		this.dom.quitar_columna_tabla('IU_manage_table', 'EDIT');
	}

	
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

	createForm_SHOWCURRENT(fila){
		fila = this.normalizar_fila(fila);
		this.dom.assign_property_value('class_contenido_titulo_form','class','text_contenido_titulo_form_rolaccionfuncionalidad_SHOWCURRENT');
		this.dom.colocar_contenido('contenedor_IU_form', this.manual_form_creation());
		this.dom.show_element('Div_IU_form','block');

		this.fijar_claves(fila);
		this.dom.colocartodosreadonly('form_iu');

		setLang();
	}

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

	
	normalizar_fila(fila){
		var nueva = Object.assign({}, fila);
		nueva.id_funcionalidad = this.dom.valor_clave('id_funcionalidad', fila.id_funcionalidad);
		nueva.id_accion = this.dom.valor_clave('id_accion', fila.id_accion);
		nueva.id_rol = this.dom.valor_clave('id_rol', fila.id_rol);
		return nueva;
	}

	cambiarmostrarespecial(atributo, valorentrada){
		return this.mostrarcambioatributo(atributo, valorentrada);
	}

}
