
class entity_Test_Data extends Data_Test{
    constructor(entidad){
        super(entidad);
    }

	data_test_class(){

		
		
		this.dom = new entity_dom_fields();

		var salidapruebas = this.data_test_data();
		var html = this.construir_html_resultados(salidapruebas);

		var ventana = window.open('', '_blank');
		if (ventana === null){
			alert(this.texto('text_test_ventana_bloqueada', 'El navegador ha bloqueado la ventana de resultados. Permite las ventanas emergentes para este sitio.'));
			return false;
		}
		ventana.document.open();
		ventana.document.write(html);
		ventana.document.close();

		return true;

	}

	texto(clave, pordefecto){
		if ((window.traduccion) && (window.traduccion[clave] !== undefined) && (window.traduccion[clave] !== '')){
			return window.traduccion[clave];
		}
		return pordefecto;
	}

	descripcion_traducida(prueba){
		if (window.traduccion === textos_ES){
			return prueba.descripcion;
		}
		var def = this.devolver_def(prueba.NumDef);
		var tipo = def[5];
		var frase = this.texto('text_test_desc_'+tipo, prueba.descripcion);
		if (frase === prueba.descripcion){
			return frase;
		}
		var numero = String(prueba.descripcion).match(/[0-9]+( MB)?/);
		if ((numero !== null) && (tipo != 'valid')){
			frase += ' '+numero[0];
		}
		return frase;
	}

	construir_html_resultados(salidapruebas){

		var total = salidapruebas.length;
		var correctas = salidapruebas.filter(p => p.pruebastatus == 'CORRECTO').length;
		var incorrectas = total - correctas;
		var sintraduccion = salidapruebas.filter(p => p.traduccionError == 'sintraduccion').length;

		var columnas = ['entidad','campo','NumDef','NumPrueba','descripcion','accion','valorprueba',
						'respuestaesperada','resultadoprueba','pruebastatus','traduccionError'];
		var cabeceras = ['Entidad','Campo','Nº test','Nº prueba','Descripción','Acción','Valor prueba',
						'Resultado esperado','Resultado obtenido','Estado','Mensaje'];

		var filas = '';
		for (var i=0;i<salidapruebas.length;i++){
			var p = salidapruebas[i];
			filas += '<tr>';
			for (var j=0;j<columnas.length;j++){
				var clave = columnas[j];
				var estilo = '';
				var valor = p[clave];
				if ((clave == 'pruebastatus') && (p[clave] == 'INCORRECTO')) { estilo = ' class="ko"'; }
				if ((clave == 'pruebastatus') && (p[clave] == 'CORRECTO')) { estilo = ' class="ok"'; }
				if ((clave == 'traduccionError') && (p[clave] == 'sintraduccion')) { estilo = ' class="ko"'; }
				if (clave == 'pruebastatus') { valor = this.texto('text_test_'+p[clave], p[clave]); }
				if ((clave == 'traduccionError') && (p[clave] == 'sintraduccion')) { valor = this.texto('text_test_sintraduccion_valor', p[clave]); }
				if (clave == 'descripcion') { valor = this.descripcion_traducida(p); }
				filas += '<td'+estilo+'>'+valor+'</td>';
			}
			filas += '</tr>';
		}

		var thead = '<tr>';
		for (var k=0;k<columnas.length;k++){
			thead += '<th>'+this.texto('text_test_col_'+columnas[k], cabeceras[k])+'</th>';
		}
		thead += '</tr>';

		var titulo = this.texto('text_test_titulo', 'Resultado de pruebas')+': '+this.entidad.nombreentidad;

		return `<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<title>`+titulo+`</title>
<style>
	body { font-family: Arial, sans-serif; margin: 20px; }
	table { border-collapse: collapse; width: 100%; font-size: 13px; }
	th, td { border: 1px solid #999; padding: 4px 6px; vertical-align: top; }
	th { background: #ffff99; position: sticky; top: 0; }
	td.ok { background: #c8f0c8; }
	td.ko { background: #f08080; }
	.resumen span { margin-right: 20px; font-weight: bold; }
</style>
</head>
<body>
	<h2>`+titulo+`</h2>
	<p class="resumen">
		<span>`+this.texto('text_test_total','Total')+`: `+total+`</span>
		<span>`+this.texto('text_test_correctas','Correctas')+`: `+correctas+`</span>
		<span>`+this.texto('text_test_incorrectas','Incorrectas')+`: `+incorrectas+`</span>
		<span>`+this.texto('text_test_sintraduccion','Sin traducción')+`: `+sintraduccion+`</span>
	</p>
	<table>
		<thead>`+thead+`</thead>
		<tbody>`+filas+`</tbody>
	</table>
</body>
</html>`;

	}

}
