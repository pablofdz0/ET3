/**
 * Clase entity_validations: validaciones generales ampliadas.
 *
 * @file Entity_Validations_Class.js
 */

/**
 * Validaciones atómicas generales ampliadas para los campos que la clase padre no trata.
 *
 * @class
 * @extends Validations
 */
class entity_validations extends Validations{
    /**
     * Crea el objeto de validaciones.
     */
    constructor(){
        super();
    }

	/**
	 * Comprueba el tamaño mínimo del valor. Amplía la clase padre para textarea, select y password;
	 * el resto de campos los delega en Validations.min_size.
	 *
	 * @param {string} id Id del campo.
	 * @param {number} minsize Tamaño mínimo.
	 * @returns {boolean} true si cumple el tamaño mínimo.
	 */
	min_size(id, minsize){
		let elemento = document.getElementById(id);
		if ((elemento.tagName == 'TEXTAREA') || (elemento.tagName == 'SELECT') || (elemento.type == 'password')){
			return !(elemento.value.length < minsize);
		}
		return super.min_size(id, minsize);
	}

	/**
	 * Comprueba el tamaño máximo del valor. Amplía la clase padre para textarea, select y password;
	 * el resto de campos los delega en Validations.max_size.
	 *
	 * @param {string} id Id del campo.
	 * @param {number} maxsize Tamaño máximo.
	 * @returns {boolean} true si cumple el tamaño máximo.
	 */
	max_size(id, maxsize){
		let elemento = document.getElementById(id);
		if ((elemento.tagName == 'TEXTAREA') || (elemento.tagName == 'SELECT') || (elemento.type == 'password')){
			return !(elemento.value.length > maxsize);
		}
		return super.max_size(id, maxsize);
	}

}
