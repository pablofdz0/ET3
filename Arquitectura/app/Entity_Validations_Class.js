class entity_validations extends Validations{
    constructor(){
        super();
    }

	min_size(id, minsize){
		let elemento = document.getElementById(id);
		if ((elemento.tagName == 'TEXTAREA') || (elemento.tagName == 'SELECT') || (elemento.type == 'password')){
			return !(elemento.value.length < minsize);
		}
		return super.min_size(id, minsize);
	}

	max_size(id, maxsize){
		let elemento = document.getElementById(id);
		if ((elemento.tagName == 'TEXTAREA') || (elemento.tagName == 'SELECT') || (elemento.type == 'password')){
			return !(elemento.value.length > maxsize);
		}
		return super.max_size(id, maxsize);
	}

}
