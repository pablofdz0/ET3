/**
 * Creación y manipulación de la interfaz: menú, tabla de datos, formularios y sus campos.
 *
 * @file Dom_class.js
 */

/**
 * Crea y manipula los elementos html de la interfaz a partir de la estructura de una entidad.
 *
 * Cada campo del formulario se coloca en un div con id div_ATRIBUTO que contiene su label,
 * el campo (id = nombre del atributo) y un span de error (id error_ATRIBUTO).
 * Los radio y checkbox se agrupan en un div con id = nombre del atributo y cada opción
 * tiene id ATRIBUTO_N.
 *
 * Tipos de campo soportados (html.tag): input (cualquier html.type), textarea,
 * select (simple o con multiple), radio y checkbox (simple o con multiple).
 *
 * @class
 */
class Dom {

	/**
	 * Crea el objeto de manipulación del DOM.
	 */
	constructor() {
	}

	// ------------------------------------------------------------------ utilidades

	/**
	 * Muestra un elemento.
	 *
	 * @param {string} id Id del elemento.
	 * @param {string} [modo='block'] Valor de style.display.
	 * @returns {void}
	 */
	mostrar(id, modo = 'block') {
		const el = document.getElementById(id);
		if (el) {
			el.style.display = modo;
		}
	}

	/**
	 * Oculta un elemento.
	 *
	 * @param {string} id Id del elemento.
	 * @returns {void}
	 */
	ocultar(id) {
		const el = document.getElementById(id);
		if (el) {
			el.style.display = 'none';
		}
	}

	/**
	 * Vacía el contenido de un elemento.
	 *
	 * @param {string} id Id del elemento.
	 * @returns {void}
	 */
	vaciar(id) {
		const el = document.getElementById(id);
		if (el) {
			el.innerHTML = '';
		}
	}

	/**
	 * Crea un elemento html con atributos y, opcionalmente, una clave de traducción.
	 *
	 * @param {string} tag Tag html.
	 * @param {Object<string, string>} [atributos={}] Atributos a colocar.
	 * @param {string} [clavetexto=''] Clave de traducción (se coloca en data-texto).
	 * @returns {HTMLElement} Elemento creado.
	 */
	crearElemento(tag, atributos = {}, clavetexto = '') {
		const el = document.createElement(tag);
		for (const nombre in atributos) {
			el.setAttribute(nombre, atributos[nombre]);
		}
		if (clavetexto !== '') {
			el.dataset.texto = clavetexto;
		}
		return el;
	}

	// ------------------------------------------------------------------ menú

	/**
	 * Crea las opciones del menú, una por entidad.
	 *
	 * @param {string} idlista Id de la lista (ul/ol) donde se colocan las opciones.
	 * @param {string[]} entidades Nombres de las entidades.
	 * @param {function(string): void} alSeleccionar Función a la que se llama con el nombre de la entidad elegida.
	 * @returns {void}
	 */
	crearMenu(idlista, entidades, alSeleccionar) {
		const lista = document.getElementById(idlista);
		lista.innerHTML = '';
		for (const nombre of entidades) {
			const li = this.crearElemento('li', { class: 'opcionmenu' });
			const span = this.crearElemento('span', { id: 'menu_' + nombre }, 'menu_' + nombre);
			span.addEventListener('click', () => alSeleccionar(nombre));
			li.append(span);
			lista.append(li);
		}
	}

	// ------------------------------------------------------------------ tabla

	/**
	 * Crea la tabla de datos de una entidad. Cada fila lleva los iconos EDIT, DELETE y
	 * SHOWCURRENT, que abren el formulario correspondiente con los datos de esa fila.
	 *
	 * @param {string} idcontenedor Id del contenedor de la tabla.
	 * @param {string[]} columnas Atributos que forman las columnas, en orden.
	 * @param {Array<Object>} datos Tuplas a mostrar.
	 * @param {function(string, *): (string|Node)} formatear Función que devuelve cómo se muestra un valor.
	 * @param {function(string, Object): void} alPulsarAccion Función a la que se llama con la acción y la tupla.
	 * @param {string[]} [acciones=Dom.ACCIONES_FILA] Acciones que aparecen como icono en cada fila.
	 * @returns {HTMLTableElement} Tabla creada.
	 */
	crearTabla(idcontenedor, columnas, datos, formatear, alPulsarAccion, acciones = Dom.ACCIONES_FILA) {
		const contenedor = document.getElementById(idcontenedor);
		contenedor.innerHTML = '';
		contenedor.className = '';
		contenedor.style.display = 'block';

		const tabla = this.crearElemento('table', { id: 'tabla_datos', class: 'tabla_datos' });
		const thead = this.crearElemento('thead');
		const tbody = this.crearElemento('tbody');
		const cabecera = this.crearElemento('tr');

		for (const columna of columnas) {
			cabecera.append(this.crearElemento('th', { class: 'col_' + columna }, columna));
		}
		for (const accion of acciones) {
			cabecera.append(this.crearElemento('th', { class: 'col_accion' }, 'accion_' + accion));
		}
		thead.append(cabecera);

		for (const tupla of datos) {
			const fila = this.crearElemento('tr');
			for (const columna of columnas) {
				const celda = this.crearElemento('td', { class: 'col_' + columna });
				const valor = formatear(columna, tupla[columna]);
				if (valor instanceof Node) {
					celda.append(valor);
				}
				else {
					celda.textContent = valor;
				}
				fila.append(celda);
			}
			for (const accion of acciones) {
				const celda = this.crearElemento('td', { class: 'col_accion' });
				const icono = this.crearElemento('img', {
					src: './iconos/' + accion + '.png',
					class: 'icono_accion',
					'data-texto-title': 'accion_' + accion,
				});
				icono.addEventListener('click', () => alPulsarAccion(accion, tupla));
				celda.append(icono);
				fila.append(celda);
			}
			tbody.append(fila);
		}

		tabla.append(thead, tbody);
		contenedor.append(tabla);
		return tabla;
	}

	/**
	 * Muestra un mensaje traducible en lugar de la tabla (por ejemplo, búsqueda sin resultados).
	 *
	 * @param {string} idcontenedor Id del contenedor de la tabla.
	 * @param {string} clave Clave de traducción del mensaje.
	 * @returns {void}
	 */
	mostrarMensajeTabla(idcontenedor, clave) {
		const contenedor = document.getElementById(idcontenedor);
		contenedor.innerHTML = '';
		contenedor.style.display = 'block';
		contenedor.append(this.crearElemento('p', { class: 'mensaje_tabla' }, clave));
	}

	/**
	 * Rellena el select de columnas visibles de la tabla.
	 *
	 * @param {string} idselect Id del select múltiple.
	 * @param {string[]} columnas Todas las columnas de la tabla.
	 * @param {string[]} visibles Columnas visibles.
	 * @param {function(string[]): void} alCambiar Función a la que se llama con las columnas seleccionadas.
	 * @returns {void}
	 */
	crearSelectorColumnas(idselect, columnas, visibles, alCambiar) {
		const select = document.getElementById(idselect);
		select.innerHTML = '';
		select.size = Math.min(columnas.length, 6);
		for (const columna of columnas) {
			const opcion = this.crearElemento('option', { value: columna }, columna);
			opcion.selected = visibles.includes(columna);
			select.append(opcion);
		}
		select.onchange = () => {
			alCambiar([...select.selectedOptions].map((o) => o.value));
		};
	}

	/**
	 * Muestra solo las columnas visibles de la tabla de datos.
	 *
	 * @param {string[]} columnas Todas las columnas de la tabla.
	 * @param {string[]} visibles Columnas a mostrar.
	 * @returns {void}
	 */
	aplicarColumnasVisibles(columnas, visibles) {
		for (const columna of columnas) {
			const display = visibles.includes(columna) ? '' : 'none';
			document.querySelectorAll('#tabla_datos .col_' + CSS.escape(columna)).forEach((el) => {
				el.style.display = display;
			});
		}
	}

	// ------------------------------------------------------------------ matriz de checkboxes

	/**
	 * Dibuja una matriz de checkboxes filas × columnas, pensada para gestionar una relación
	 * entre dos entidades (por ejemplo funcionalidades × acciones). Cada casilla representa
	 * un par (fila, columna): las que no son posibles se pintan como "-" y las existentes
	 * salen marcadas. Al cambiar una casilla se llama a config.alCambiar.
	 *
	 * @param {string} idcontenedor Id del contenedor donde se pinta la matriz (se sustituye su contenido).
	 * @param {Array<Object>} filas Tuplas que forman las filas.
	 * @param {Array<Object>} columnas Tuplas que forman las columnas.
	 * @param {Object} config Configuración de la matriz.
	 * @param {string} config.campoFila Atributo id de las filas.
	 * @param {(string|string[])} config.textoFila Atributo o atributos de texto de las filas.
	 * @param {string} config.campoColumna Atributo id de las columnas.
	 * @param {(string|string[])} config.textoColumna Atributo o atributos de texto de las columnas.
	 * @param {string} [config.claveEsquina=''] Clave de traducción de la celda de la esquina.
	 * @param {function(string, string): boolean} [config.esPosible] Indica si la casilla (idfila, idcolumna) se puede marcar. Por defecto, todas.
	 * @param {function(string, string): boolean} config.estaMarcada Indica si la casilla (idfila, idcolumna) sale marcada.
	 * @param {function(HTMLInputElement, string, string): void} config.alCambiar Función a la que se llama con la casilla, el id de la fila y el de la columna.
	 * @returns {HTMLTableElement} Tabla de la matriz.
	 */
	crearMatrizCheckboxes(idcontenedor, filas, columnas, config) {
		const contenedor = document.getElementById(idcontenedor);
		contenedor.innerHTML = '';
		contenedor.style.display = 'block';
		const esPosible = config.esPosible || (() => true);
		const texto = (tupla, campoid, campotexto) => this.textoTupla(tupla, campoid, campotexto);

		const tabla = this.crearElemento('table', { id: 'tabla_matriz', class: 'tabla_datos tabla_matriz' });
		const cabecera = this.crearElemento('tr');
		cabecera.append(this.crearElemento('th', { class: 'esquina_matriz' }, config.claveEsquina || ''));
		for (const columna of columnas) {
			const th = this.crearElemento('th');
			th.textContent = texto(columna, config.campoColumna, config.textoColumna);
			cabecera.append(th);
		}
		tabla.append(cabecera);

		for (const fila of filas) {
			const tr = this.crearElemento('tr');
			const th = this.crearElemento('th');
			th.textContent = texto(fila, config.campoFila, config.textoFila);
			tr.append(th);
			for (const columna of columnas) {
				const idfila = String(fila[config.campoFila]);
				const idcolumna = String(columna[config.campoColumna]);
				const td = this.crearElemento('td', { class: 'celda_matriz' });
				if (esPosible(idfila, idcolumna)) {
					const casilla = this.crearElemento('input', {
						type: 'checkbox',
						id: 'matriz_' + idfila + '_' + idcolumna,
						'data-fila': idfila,
						'data-columna': idcolumna,
					});
					casilla.checked = Boolean(config.estaMarcada(idfila, idcolumna));
					casilla.addEventListener('change', () => config.alCambiar(casilla, idfila, idcolumna));
					td.append(casilla);
				}
				else {
					td.textContent = '-';
					td.classList.add('celda_no_posible');
				}
				tr.append(td);
			}
			tabla.append(tr);
		}
		contenedor.append(tabla);
		return tabla;
	}

	// ------------------------------------------------------------------ formulario

	/**
	 * Crea el formulario form_iu vacío en un contenedor (sustituye el que hubiera).
	 *
	 * @param {string} idcontenedor Id del contenedor.
	 * @param {string} accion Acción del formulario; se guarda en data-accion.
	 * @returns {HTMLFormElement} Formulario creado.
	 */
	crearFormulario(idcontenedor, accion) {
		const contenedor = document.getElementById(idcontenedor);
		contenedor.innerHTML = '';
		const form = this.crearElemento('form', {
			id: 'form_iu',
			class: 'formulario',
			'data-accion': accion,
			novalidate: 'novalidate',
		});
		contenedor.append(form);
		return form;
	}

	/**
	 * Crea el campo de un atributo dentro de su div (label, campo y span de error) y lo añade al formulario.
	 *
	 * @param {HTMLFormElement} form Formulario.
	 * @param {string} atributo Nombre del atributo (será el id del campo).
	 * @param {Object} def Definición del atributo en la estructura.
	 * @param {string} accion Acción del formulario. En SEARCH no se colocan valores por defecto.
	 * @returns {HTMLElement} Div que contiene el campo.
	 */
	crearCampo(form, atributo, def, accion) {
		const html = def.html || {};
		const tag = this.tagCampo(def);

		const div = this.crearElemento('div', { id: 'div_' + atributo, class: 'campo_form' });
		const label = this.crearElemento('label', { id: 'label_' + atributo, for: atributo }, atributo);
		div.append(label);

		let campo;
		switch (tag) {
			case 'textarea':
				campo = this.crearTextarea(atributo, html);
				break;
			case 'select':
				campo = this.crearSelect(atributo, html);
				break;
			case 'radio':
			case 'checkbox':
				campo = this.crearGrupoOpciones(atributo, html, tag);
				break;
			default:
				campo = this.crearInput(atributo, html);
				break;
		}
		div.append(campo);

		const error = this.crearElemento('span', { id: 'error_' + atributo, class: 'error_campo', 'data-error': '1' });
		div.append(error);
		form.append(div);

		if (accion === 'ADD' && html.default_value !== undefined) {
			this.setValor(atributo, def, html.default_value);
		}
		return div;
	}

	/**
	 * Crea un input del tipo indicado en html.type.
	 *
	 * @param {string} atributo Nombre del atributo.
	 * @param {Object} html Parte html de la definición del atributo.
	 * @returns {HTMLInputElement} Input creado.
	 */
	crearInput(atributo, html) {
		const input = this.crearElemento('input', {
			id: atributo,
			name: atributo,
			type: html.type || 'text',
		});
		if (html.component_visible_size && input.type !== 'file') {
			input.size = html.component_visible_size;
		}
		if (html.multiple && input.type === 'file') {
			input.multiple = true;
		}
		return input;
	}

	/**
	 * Crea un textarea con html.rows filas y html.columns columnas.
	 *
	 * @param {string} atributo Nombre del atributo.
	 * @param {Object} html Parte html de la definición del atributo.
	 * @returns {HTMLTextAreaElement} Textarea creado.
	 */
	crearTextarea(atributo, html) {
		const textarea = this.crearElemento('textarea', { id: atributo, name: atributo });
		textarea.rows = html.rows || 3;
		textarea.cols = html.columns || html.component_visible_size || 30;
		return textarea;
	}

	/**
	 * Crea un select con las opciones de html.options. Si no es múltiple se añade
	 * una primera opción vacía para que haya que elegir un valor.
	 *
	 * @param {string} atributo Nombre del atributo.
	 * @param {Object} html Parte html de la definición del atributo.
	 * @returns {HTMLSelectElement} Select creado.
	 */
	crearSelect(atributo, html) {
		const select = this.crearElemento('select', { id: atributo, name: atributo });
		if (html.multiple) {
			select.multiple = true;
			select.size = Math.min((html.options || []).length, html.component_visible_size || 5) || 1;
		}
		else {
			select.append(this.crearElemento('option', { value: '' }));
		}
		for (const opcion of html.options || []) {
			const option = this.crearElemento('option', { value: opcion });
			option.textContent = opcion;
			select.append(option);
		}
		return select;
	}

	/**
	 * Devuelve el texto 'id - texto' de una tupla, para mostrar una clave junto a su nombre.
	 *
	 * @param {Object} tupla Tupla.
	 * @param {string} campoid Atributo id.
	 * @param {(string|string[])} campotexto Atributo o atributos de texto (se unen con espacios).
	 * @returns {string} Texto de la tupla.
	 */
	textoTupla(tupla, campoid, campotexto) {
		const partes = [].concat(campotexto || []).map((c) => tupla[c]).filter((v) => v !== undefined && v !== null && v !== '');
		return String(tupla[campoid]) + (partes.length > 0 ? ' - ' + partes.join(' ') : '');
	}

	/**
	 * Crea un select cuyas opciones son tuplas de una entidad (value = id, texto = 'id - texto').
	 *
	 * @param {string} id Id y name del select.
	 * @param {Array<Object>} tuplas Tuplas con las que crear las opciones.
	 * @param {string} campovalor Atributo que se usa como value.
	 * @param {(string|string[])} campotexto Atributo o atributos que se muestran junto al id.
	 * @param {boolean} [opcionvacia=true] Si es true añade una primera opción vacía.
	 * @returns {HTMLSelectElement} Select creado.
	 */
	crearSelectTuplas(id, tuplas, campovalor, campotexto, opcionvacia = true) {
		const select = this.crearElemento('select', { id: id, name: id });
		if (opcionvacia) {
			select.append(this.crearElemento('option', { value: '' }));
		}
		for (const tupla of tuplas) {
			const opcion = this.crearElemento('option', { value: tupla[campovalor] });
			opcion.textContent = this.textoTupla(tupla, campovalor, campotexto);
			select.append(opcion);
		}
		return select;
	}

	/**
	 * Crea un grupo de radio o checkbox con las opciones de html.options.
	 *
	 * - checkbox con multiple: se pueden marcar varias opciones.
	 * - checkbox sin multiple: solo una opción marcada (con una sola opción funciona como sí/no).
	 * - radio sin multiple: grupo normal, una opción.
	 * - radio con multiple: cada opción se marca y desmarca por separado, así que admite varias.
	 *
	 * @param {string} atributo Nombre del atributo.
	 * @param {Object} html Parte html de la definición del atributo.
	 * @param {string} tipo 'radio' o 'checkbox'.
	 * @returns {HTMLElement} Div con las opciones.
	 */
	crearGrupoOpciones(atributo, html, tipo) {
		const grupo = this.crearElemento('div', { id: atributo, class: 'grupo_opciones', 'data-tipo': tipo });
		const opciones = (html.options && html.options.length > 0) ? html.options : ['1'];
		const multiple = Boolean(html.multiple);

		opciones.forEach((opcion, i) => {
			const idopcion = atributo + '_' + i;
			const input = this.crearElemento('input', {
				id: idopcion,
				type: tipo,
				value: opcion,
				name: (tipo === 'radio' && multiple) ? idopcion : atributo,
			});
			if (tipo === 'checkbox' && !multiple) {
				// solo una opción marcada
				input.addEventListener('change', () => {
					if (input.checked) {
						grupo.querySelectorAll('input').forEach((otro) => {
							if (otro !== input) {
								otro.checked = false;
							}
						});
					}
				});
			}
			if (tipo === 'radio' && multiple) {
				// un radio se puede desmarcar volviendo a pulsarlo
				input.addEventListener('click', () => {
					if (input.dataset.marcado === '1') {
						input.checked = false;
					}
					input.dataset.marcado = input.checked ? '1' : '0';
					grupo.dispatchEvent(new Event('change'));
				});
			}
			const label = this.crearElemento('label', { for: idopcion, class: 'label_opcion' });
			label.textContent = opcion;
			grupo.append(input, label);
		});
		return grupo;
	}

	/**
	 * Devuelve los inputs de un grupo de radio o checkbox.
	 *
	 * @param {string} atributo Nombre del atributo.
	 * @returns {HTMLInputElement[]} Inputs del grupo.
	 */
	opcionesGrupo(atributo) {
		const grupo = document.getElementById(atributo);
		return grupo ? [...grupo.querySelectorAll('input')] : [];
	}

	/**
	 * Devuelve el tag con el que se crea el campo de un atributo (html.tag en minúsculas, input
	 * por defecto). Un select o radio sin html.options no permitiría elegir nada, así que se crea
	 * como input.
	 *
	 * @param {Object} def Definición del atributo.
	 * @returns {string} Tag del campo (input, textarea, select, radio o checkbox).
	 */
	tagCampo(def) {
		const html = def.html || {};
		const tag = String(html.tag || 'input').toLowerCase();
		const sinOpciones = !(Array.isArray(html.options) && html.options.length > 0);
		return ((tag === 'select' || tag === 'radio') && sinOpciones) ? 'input' : tag;
	}

	/**
	 * Indica si el campo de un atributo admite varios valores.
	 *
	 * @param {Object} def Definición del atributo.
	 * @returns {boolean} true si admite varios valores.
	 */
	esMultivalor(def) {
		const html = def.html || {};
		return Boolean(html.multiple) && ['select', 'checkbox', 'radio'].includes(this.tagCampo(def));
	}

	/**
	 * Indica si el campo de un atributo es un input de tipo file.
	 *
	 * @param {Object} def Definición del atributo.
	 * @returns {boolean} true si es un campo de fichero.
	 */
	esFichero(def) {
		const html = def.html || {};
		return String(html.tag || 'input').toLowerCase() === 'input' && html.type === 'file';
	}

	/**
	 * Coloca un valor en el campo de un atributo. En los campos de varios valores acepta
	 * un array o un texto separado por comas. Los campos de fichero no se pueden rellenar.
	 *
	 * @param {string} atributo Nombre del atributo.
	 * @param {Object} def Definición del atributo.
	 * @param {*} valor Valor a colocar.
	 * @returns {void}
	 */
	setValor(atributo, def, valor) {
		if (this.esFichero(def)) {
			return;
		}
		let lista;
		if (Array.isArray(valor)) {
			lista = valor.map(String);
		}
		else if (valor === null || valor === undefined) {
			lista = [];
		}
		else {
			lista = this.esMultivalor(def) ? String(valor).split(',') : [String(valor)];
		}
		const tag = this.tagCampo(def);

		if (tag === 'radio' || tag === 'checkbox') {
			this.opcionesGrupo(atributo).forEach((input) => {
				input.checked = lista.map((v) => v.trim()).includes(input.value);
				input.dataset.marcado = input.checked ? '1' : '0';
			});
			return;
		}
		const campo = document.getElementById(atributo);
		if (!campo) {
			return;
		}
		if (tag === 'select' && campo.multiple) {
			[...campo.options].forEach((o) => {
				o.selected = lista.map((v) => v.trim()).includes(o.value);
			});
			return;
		}
		campo.value = lista.length > 0 ? lista[0] : '';
	}

	/**
	 * Devuelve el valor del campo de un atributo como texto. En los campos de varios
	 * valores, los valores marcados se unen con comas. En un campo de fichero devuelve
	 * los nombres de los ficheros.
	 *
	 * @param {string} atributo Nombre del atributo.
	 * @param {Object} def Definición del atributo.
	 * @returns {string} Valor del campo.
	 */
	getValor(atributo, def) {
		const tag = this.tagCampo(def);
		if (tag === 'radio' || tag === 'checkbox') {
			return this.opcionesGrupo(atributo).filter((i) => i.checked).map((i) => i.value).join(',');
		}
		const campo = document.getElementById(atributo);
		if (!campo) {
			return '';
		}
		if (this.esFichero(def)) {
			return this.getFicheros(atributo, def).map((f) => f.name).join(',');
		}
		if (tag === 'select' && campo.multiple) {
			return [...campo.selectedOptions].map((o) => o.value).join(',');
		}
		return campo.value;
	}

	/**
	 * Devuelve los valores marcados en el campo de un atributo como array (select múltiple,
	 * radio o checkbox). En un campo de un solo valor devuelve un array con ese valor, o vacío
	 * si no tiene.
	 *
	 * @param {string} atributo Nombre del atributo.
	 * @param {Object} def Definición del atributo.
	 * @returns {string[]} Valores marcados.
	 */
	getValores(atributo, def) {
		const tag = this.tagCampo(def);
		if (tag === 'radio' || tag === 'checkbox') {
			return this.opcionesGrupo(atributo).filter((i) => i.checked).map((i) => i.value);
		}
		const campo = document.getElementById(atributo);
		if (campo && tag === 'select' && campo.multiple) {
			return [...campo.selectedOptions].map((o) => o.value);
		}
		const valor = this.getValor(atributo, def);
		return valor === '' ? [] : [valor];
	}

	/**
	 * Devuelve los ficheros seleccionados en el campo de un atributo.
	 *
	 * @param {string} atributo Nombre del atributo.
	 * @param {Object} def Definición del atributo.
	 * @returns {File[]} Ficheros seleccionados (vacío si no es un campo de fichero).
	 */
	getFicheros(atributo, def) {
		const campo = document.getElementById(atributo);
		if (!campo || !this.esFichero(def) || !campo.files) {
			return [];
		}
		return [...campo.files];
	}

	/**
	 * Pone el campo de un atributo en solo lectura. Los select, radio, checkbox y file se
	 * deshabilitan, porque readonly no les afecta.
	 *
	 * @param {string} atributo Nombre del atributo.
	 * @param {Object} def Definición del atributo.
	 * @returns {void}
	 */
	bloquearCampo(atributo, def) {
		const tag = this.tagCampo(def);
		if (tag === 'radio' || tag === 'checkbox') {
			this.opcionesGrupo(atributo).forEach((i) => { i.disabled = true; });
			return;
		}
		const campo = document.getElementById(atributo);
		if (!campo) {
			return;
		}
		if (tag === 'select' || this.esFichero(def)) {
			campo.disabled = true;
		}
		else {
			campo.readOnly = true;
		}
		campo.classList.add('campo_bloqueado');
	}

	/**
	 * Asocia una función de validación al campo de un atributo: onblur en input y textarea,
	 * onchange en select, file, radio y checkbox.
	 *
	 * @param {string} atributo Nombre del atributo.
	 * @param {Object} def Definición del atributo.
	 * @param {function(): void} funcion Función a ejecutar.
	 * @returns {void}
	 */
	colocarValidacion(atributo, def, funcion) {
		const campo = document.getElementById(atributo);
		if (!campo) {
			return;
		}
		const tag = campo.tagName;
		const evento = ((tag === 'INPUT' && campo.type !== 'file') || tag === 'TEXTAREA') ? 'blur' : 'change';
		campo.addEventListener(evento, funcion);
	}

	/**
	 * Añade al formulario el botón de submit con el icono de la acción.
	 *
	 * @param {HTMLFormElement} form Formulario.
	 * @param {string} accion Acción (ADD, EDIT, DELETE, SEARCH).
	 * @returns {HTMLButtonElement} Botón creado.
	 */
	colocarBoton(form, accion) {
		const div = this.crearElemento('div', { id: 'div_boton' });
		const boton = this.crearElemento('button', { id: 'submit_button', type: 'submit' });
		boton.append(this.crearElemento('img', { src: './iconos/' + accion + '.png', 'data-texto-title': 'accion_' + accion }));
		div.append(boton);
		form.append(div);
		return boton;
	}

	/**
	 * Marca el campo de un atributo con error y muestra el código de error (traducible) en su span.
	 *
	 * @param {string} atributo Nombre del atributo.
	 * @param {string} codigo Código de error.
	 * @returns {void}
	 */
	mostrarErrorCampo(atributo, codigo) {
		const campo = document.getElementById(atributo);
		const error = document.getElementById('error_' + atributo);
		if (campo) {
			campo.classList.remove('campo_ok');
			campo.classList.add('campo_error');
		}
		if (error) {
			error.dataset.texto = codigo;
			error.style.display = 'inline';
		}
	}

	/**
	 * Marca el campo de un atributo como correcto y oculta su mensaje de error.
	 *
	 * @param {string} atributo Nombre del atributo.
	 * @returns {void}
	 */
	mostrarExitoCampo(atributo) {
		const campo = document.getElementById(atributo);
		const error = document.getElementById('error_' + atributo);
		if (campo) {
			campo.classList.remove('campo_error');
			campo.classList.add('campo_ok');
		}
		if (error) {
			error.dataset.texto = '';
			error.textContent = '';
			error.style.display = 'none';
		}
	}

	// ------------------------------------------------------------------ modal de error

	/**
	 * Muestra el modal de error de acción con el código de error (traducible).
	 *
	 * @param {string} codigo Código de error devuelto por el back.
	 * @returns {void}
	 */
	abrirModalError(codigo) {
		const mensaje = document.getElementById('error_action_msg');
		mensaje.dataset.texto = codigo;
		mensaje.dataset.error = '1';
		this.mostrar('error_action_modal');
		this.mostrar('modal_action_overlay');
	}

	/**
	 * Cierra el modal de error de acción.
	 *
	 * @returns {void}
	 */
	cerrarModalError() {
		this.ocultar('error_action_modal');
		this.ocultar('modal_action_overlay');
	}
}

/**
 * Acciones que aparecen como icono en cada fila de la tabla.
 *
 * @type {string[]}
 */
Dom.ACCIONES_FILA = ['EDIT', 'DELETE', 'SHOWCURRENT'];