
class entity_dom_fields extends dom_fields{
    constructor(){
        super();
    }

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

	abrirModalError(errorMsg){
		document.getElementById('error_action_modal').style.display = 'block';
		document.getElementById('modal_action_overlay').style.display = 'block';
		var mensaje = document.getElementById('error_action_msg');
		mensaje.className = errorMsg;
		mensaje.innerHTML = errorMsg;
		setLang();
	}

	mostrar_error_campo(id, codigoerror){
		document.getElementById('error_'+id).className = '';
		super.mostrar_error_campo(id, codigoerror);
	}

	mostrar_exito_campo(id){
		super.mostrar_exito_campo(id);
		document.getElementById('error_'+id).className = '';
	}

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


	colocar_contenido(idcontenedor, contenido){
		document.getElementById(idcontenedor).innerHTML = contenido;
	}

	valor_campo(id){
		return document.getElementById(id).value;
	}

	quitar_columna_tabla(idtabla, columna){
		var celdas = document.querySelectorAll('#'+idtabla+' .tabla-th-'+columna+', #'+idtabla+' .tabla-td-'+columna);
		for (var i=0;i<celdas.length;i++){
			celdas[i].remove();
		}
	}

	mostrar_tabla_vacia(idtabla){
		var tabla = document.getElementById(idtabla);
		tabla.style.display = 'block';
		tabla.innerHTML = 'No se han encontrado elementos que coincidan con la búsqueda';
		tabla.className = 'RECORDSET_VACIO';
		setLang();
	}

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

	casilla_marcada(casilla){
		return casilla.checked;
	}

	bloquear_casilla(casilla, bloquear){
		casilla.disabled = bloquear;
	}

	invertir_casilla(casilla){
		casilla.checked = !casilla.checked;
	}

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

	texto_clave(atributo, valor, campotexto){
		var id = this.valor_clave(atributo, valor);
		var tupla = Array.isArray(valor) ? valor[0] : valor;
		if ((tupla !== null) && (typeof tupla === 'object') && (tupla[campotexto] !== undefined)){
			return id+' - '+tupla[campotexto];
		}
		return id;
	}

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
