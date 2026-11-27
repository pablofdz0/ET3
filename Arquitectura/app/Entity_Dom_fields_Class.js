/**
 * Clase entity_dom_fields: manipulación del DOM común a las entidades.
 *
 * @file Entity_Dom_fields_Class.js
 */


/**
 * Manipulación del DOM común a todas las entidades: formularios, tabla, selects, modal de error
 * y matriz de checkboxes de las relaciones.
 *
 * @class
 * @extends dom_fields
 */
class entity_dom_fields extends dom_fields{
    /**
     * Crea el objeto de manipulación del DOM.
     */
    constructor(){
        super();
    }

	/**
	 * Crea un elemento del formulario de pruebas. Amplía la clase padre para textarea y select;
	 * el resto de tags los delega en dom_fields.crearElementoHtml.
	 *
	 * @param {string} contenedor Id del contenedor donde se coloca el elemento.
	 * @param {string} tag Tag html a crear.
	 * @param {string} nombrecampo Name e id del elemento.
	 * @param {Object} valores Objeto atributo → valor a colocar.
	 * @param {Object|null} [extra=null] Datos opcionales para crear el elemento.
	 * @returns {void}
	 */
	crearElementoHtml(contenedor, tag, nombrecampo, valores, extra=null){

		switch (tag){
			case 'textarea':
				var textarea = document.createElement('textarea');
				textarea.id = nombrecampo;
				textarea.name = nombrecampo;
				textarea.value = (valores[nombrecampo] !== undefined) ? valores[nombrecampo] : '';
				this.colocarelemento(textarea, contenedor);
				break;
			case 'select':
				var select = document.createElement('select');
				select.id = nombrecampo;
				select.name = nombrecampo;
				var valor = (valores[nombrecampo] !== undefined) ? valores[nombrecampo] : '';
				var option = document.createElement('option');
				option.value = valor;
				option.text = valor;
				option.selected = true;
				select.append(option);
				this.colocarelemento(select, contenedor);
				break;
			default:
				super.crearElementoHtml(contenedor, tag, nombrecampo, valores, extra);
				break;
		}

	}

	/**
	 * Muestra el modal de error de acción. Pone el código de error como texto y como clase
	 * para que setLang lo traduzca.
	 *
	 * @param {string} errorMsg Código de error devuelto por el back.
	 * @returns {void}
	 */
	abrirModalError(errorMsg){
		document.getElementById('error_action_modal').style.display = 'block';
		document.getElementById('modal_action_overlay').style.display = 'block';
		var mensaje = document.getElementById('error_action_msg');
		mensaje.className = errorMsg;
		mensaje.innerHTML = errorMsg;
		setLang();
	}

	/**
	 * Muestra el error de un campo. Limpia antes las clases del mensaje anterior
	 * para que no se acumulen códigos de error.
	 *
	 * @param {string} id Id del campo.
	 * @param {string} codigoerror Código de error a mostrar.
	 * @returns {void}
	 */
	mostrar_error_campo(id, codigoerror){
		document.getElementById('error_'+id).className = '';
		super.mostrar_error_campo(id, codigoerror);
	}

	/**
	 * Marca un campo como correcto y limpia la clase del mensaje de error.
	 *
	 * @param {string} id Id del campo.
	 * @returns {void}
	 */
	mostrar_exito_campo(id){
		super.mostrar_exito_campo(id);
		document.getElementById('error_'+id).className = '';
	}

	/**
	 * Rellena los campos de form_iu con los valores de la tupla.
	 * Salta file, submit y valores nulos; en textarea sustituye los saltos de línea por espacios.
	 *
	 * @param {Object} parametros Tupla con atributo → valor.
	 * @returns {void}
	 */
	rellenarvaloresform(parametros){
		let campos = document.forms['form_iu'].elements;
		for (let i=0;i<campos.length;i++){
			let campo = campos[i];
			if ((campo.type == 'file') || (campo.type == 'submit')){ continue; }
			if ((parametros[campo.id] === undefined) || (parametros[campo.id] === null)){ continue; }
			if (campo.tagName == 'TEXTAREA'){
				
				
				campo.value = String(parametros[campo.id]).replace(/[\r\n]+/g, ' ').trim();
				continue;
			}
			campo.value = parametros[campo.id];
		}
	}

	/**
	 * Pone todos los campos del formulario en solo lectura.
	 * En los select elimina las opciones no seleccionadas, porque readonly no les afecta.
	 *
	 * @param {string} idform Id del formulario.
	 * @returns {void}
	 */
	colocartodosreadonly(idform){
		let campos = document.forms[idform].elements;
		for (let i=0;i<campos.length;i++){
			let campo = campos[i];
			campo.setAttribute('readonly', true);
			if (campo.tagName == 'SELECT'){
				for (let j=campo.options.length-1;j>=0;j--){
					if (!campo.options[j].selected){ campo.remove(j); }
				}
			}
		}
	}


	/**
	 * Sustituye el contenido html de un contenedor.
	 *
	 * @param {string} idcontenedor Id del contenedor.
	 * @param {string} contenido HTML a colocar.
	 * @returns {void}
	 */
	colocar_contenido(idcontenedor, contenido){
		document.getElementById(idcontenedor).innerHTML = contenido;
	}

	/**
	 * Devuelve el valor de un campo del formulario.
	 *
	 * @param {string} id Id del campo.
	 * @returns {string} Valor del campo.
	 */
	valor_campo(id){
		return document.getElementById(id).value;
	}

	/**
	 * Elimina una columna (cabecera y celdas) de una tabla generada por showData.
	 *
	 * @param {string} idtabla Id del contenedor de la tabla.
	 * @param {string} columna Nombre de la columna.
	 * @returns {void}
	 */
	quitar_columna_tabla(idtabla, columna){
		var celdas = document.querySelectorAll('#'+idtabla+' .tabla-th-'+columna+', #'+idtabla+' .tabla-td-'+columna);
		for (var i=0;i<celdas.length;i++){
			celdas[i].remove();
		}
	}

	/**
	 * Muestra el mensaje de búsqueda sin resultados en lugar de la tabla.
	 *
	 * @param {string} idtabla Id del contenedor de la tabla.
	 * @returns {void}
	 */
	mostrar_tabla_vacia(idtabla){
		var tabla = document.getElementById(idtabla);
		tabla.style.display = 'block';
		tabla.innerHTML = 'No se han encontrado elementos que coincidan con la búsqueda';
		tabla.className = 'RECORDSET_VACIO';
		setLang();
	}

	/**
	 * Dibuja una tabla de checkboxes filas × columnas para gestionar una relación.
	 * Las casillas no posibles se pintan como "-" y las existentes salen marcadas.
	 *
	 * @param {string} idcontenedor Id del contenedor donde se pinta la matriz.
	 * @param {Array<Object>} filas Tuplas que forman las filas.
	 * @param {Array<Object>} columnas Tuplas que forman las columnas.
	 * @param {Object} config Configuración de la matriz.
	 * @param {string} config.campofila Atributo id de las filas.
	 * @param {string} config.textofila Atributo de texto de las filas.
	 * @param {string} config.campocolumna Atributo id de las columnas.
	 * @param {string} config.textocolumna Atributo de texto de las columnas.
	 * @param {string} config.claseesquina Clase de traducción de la celda de la esquina.
	 * @param {function(string, string): boolean} config.esposible Indica si la casilla se puede marcar.
	 * @param {function(string, string): boolean} config.estamarcada Indica si la casilla sale marcada.
	 * @param {string} config.funcioncambio Nombre de la función a llamar en el onchange.
	 * @param {Array<string>} [config.extra] Parámetros extra que se pasan antes de los ids a funcioncambio.
	 * @returns {void}
	 */
	crear_matriz_checkboxes(idcontenedor, filas, columnas, config){
		var estilo = 'border:1px solid #999; padding:4px 8px; text-align:center;';
		var extra = (config.extra || []).map(v => "'"+v+"', ").join('');
		var html = '<table id="matriz_relaciones" style="border-collapse:collapse;">';
		html += '<tr><th style="'+estilo+'" class="'+config.claseesquina+'"></th>';
		for (var j=0;j<columnas.length;j++){
			html += '<th style="'+estilo+'">'+columnas[j][config.campocolumna]+' - '+columnas[j][config.textocolumna]+'</th>';
		}
		html += '</tr>';
		for (var i=0;i<filas.length;i++){
			var idfila = filas[i][config.campofila];
			html += '<tr><th style="'+estilo+'text-align:left;">'+idfila+' - '+filas[i][config.textofila]+'</th>';
			for (var j=0;j<columnas.length;j++){
				var idcolumna = columnas[j][config.campocolumna];
				if (!config.esposible(idfila, idcolumna)){
					html += '<td style="'+estilo+'color:#999;">-</td>';
					continue;
				}
				var marcado = config.estamarcada(idfila, idcolumna) ? ' checked' : '';
				html += '<td style="'+estilo+'"><input type="checkbox" id="chk_'+idfila+'_'+idcolumna+'"'+marcado+
						' onchange="'+config.funcioncambio+'(this, '+extra+"'"+idfila+"', '"+idcolumna+"');\"></td>";
			}
			html += '</tr>';
		}
		html += '</table>';
		this.colocar_contenido(idcontenedor, html);
		setLang();
	}

	/**
	 * Indica si un checkbox está marcado.
	 *
	 * @param {HTMLInputElement} casilla Checkbox.
	 * @returns {boolean} true si está marcado.
	 */
	casilla_marcada(casilla){
		return casilla.checked;
	}

	/**
	 * Habilita o deshabilita un checkbox.
	 *
	 * @param {HTMLInputElement} casilla Checkbox.
	 * @param {boolean} bloquear true para deshabilitarlo.
	 * @returns {void}
	 */
	bloquear_casilla(casilla, bloquear){
		casilla.disabled = bloquear;
	}

	/**
	 * Invierte el estado de un checkbox (se usa para deshacer un cambio que el back rechaza).
	 *
	 * @param {HTMLInputElement} casilla Checkbox.
	 * @returns {void}
	 */
	invertir_casilla(casilla){
		casilla.checked = !casilla.checked;
	}

	/**
	 * Obtiene el id de una clave que el back puede devolver como valor simple, objeto o array de objetos.
	 *
	 * @param {string} atributo Nombre de la clave.
	 * @param {*} valor Valor recibido del back.
	 * @returns {*} Id de la clave.
	 */
	valor_clave(atributo, valor){
		if (Array.isArray(valor)){
			valor = valor[0];
		}
		if ((valor !== null) && (typeof valor === 'object')){
			if (valor[atributo] !== undefined){
				return valor[atributo];
			}
			return Object.values(valor)[0];
		}
		return valor;
	}

	/**
	 * Devuelve 'id - texto' de una clave foránea si el back incluye el texto; si no, solo el id.
	 *
	 * @param {string} atributo Nombre de la clave.
	 * @param {*} valor Valor recibido del back.
	 * @param {string} campotexto Atributo con el texto a mostrar.
	 * @returns {string} Texto a mostrar.
	 */
	texto_clave(atributo, valor, campotexto){
		var id = this.valor_clave(atributo, valor);
		var tupla = Array.isArray(valor) ? valor[0] : valor;
		if ((tupla !== null) && (typeof tupla === 'object') && (tupla[campotexto] !== undefined)){
			return id+' - '+tupla[campotexto];
		}
		return id;
	}

	/**
	 * Rellena un select con opciones 'id - texto' a partir de una lista de tuplas.
	 *
	 * @param {string} idselect Id del select.
	 * @param {Array<Object>} tuplas Tuplas con las que crear las opciones.
	 * @param {string} campovalor Atributo que se usa como value.
	 * @param {string} campotexto Atributo que se muestra junto al id.
	 * @param {(string|number)} [valorseleccionado=''] Valor que queda seleccionado.
	 * @param {boolean} [opcionvacia=true] Si es true añade una primera opción vacía '--'.
	 * @returns {void}
	 */
	rellenarselect(idselect, tuplas, campovalor, campotexto, valorseleccionado='', opcionvacia=true){

		var select = document.getElementById(idselect);
		if (select === null) { return; }
		select.innerHTML = '';

		if (opcionvacia){
			var vacia = document.createElement('option');
			vacia.value = '';
			vacia.text = '--';
			select.append(vacia);
		}

		for (var i=0;i<tuplas.length;i++){
			var option = document.createElement('option');
			option.value = tuplas[i][campovalor];
			option.text = tuplas[i][campovalor]+' - '+tuplas[i][campotexto];
			if (String(tuplas[i][campovalor]) == String(valorseleccionado)){
				option.selected = true;
			}
			select.append(option);
		}

	}

}
