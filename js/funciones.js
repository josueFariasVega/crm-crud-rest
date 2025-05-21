

export function mostrarAlerta(mensaje) {

    //asignamos el formulario para luego agregarle el appendChild
    const formulario = document.querySelector('#formulario');
    //asignamos una clase para ver si existe
    const existeAlerta = document.querySelector('.bg-red-100');


    //si no existe
    if (!existeAlerta) {

        //Creamos la alerta en caso que no exista
        const alerta = document.createElement('P');
        alerta.classList.add('bg-red-100', 'border-red-400', 'text-red-700','px-4', 'py-3', 'rounded', 'max-w-lg', 'mx-auto', 'mt-6', 'text-center');
        alerta.innerHTML = `
                    <strong class="font-bold">Error!</strong>
                    <span class="block sm:inline">${mensaje}</span>
        `;


        formulario.appendChild(alerta);

        setTimeout(() => {
            alerta.remove();
        }, 2000);
    }

}

export function validar(obj) {
    return !Object.values(obj).every(input => input !=="");
}