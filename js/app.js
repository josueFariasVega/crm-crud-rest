import { obtenerCliente, eliminarCliente , deleteBdAll} from './API.js'


(function () {
    const listado = document.querySelector('#listado-clientes');
    const btnAllDlt = document.querySelector('#boton-eliminar-todos-contenedor');
    const btnEliminar = document.querySelector('#eliminar-todos');
    
    document.addEventListener('DOMContentLoaded', cargarCliente);
    listado.addEventListener('click', confirmarEliminar);
    

    async function cargarCliente() {
        listado.innerHTML = '';
        const clientes = await obtenerCliente();
        
        clientes.forEach(cliente => {
            const { id, nombre, telefono, empresa, email } = cliente;
            
            const row = document.createElement('tr');
            row.innerHTML += `
                <td class="px-6 py-4 whitespace-no-wrap border-b border-gray-200">
                    <p class="text-sm leading-5 font-medium text-gray-700 text-lg  font-bold"> ${nombre} </p>
                    <p class="text-sm leading-10 text-gray-700"> ${email} </p>
                </td>
                <td class="px-6 py-4 whitespace-no-wrap border-b border-gray-200 ">
                    <p class="text-gray-700">${telefono}</p>
                </td>
                <td class="px-6 py-4 whitespace-no-wrap border-b border-gray-200  leading-5 text-gray-700">    
                    <p class="text-gray-600">${empresa}</p>
                </td>
                <td class="px-6 py-4 whitespace-no-wrap border-b border-gray-200 text-sm leading-5">
                    <a href="editar-cliente.html?id=${id}" class="text-teal-600 hover:text-teal-900 mr-5">Editar</a>
                    <a href="#" data-cliente="${id}" class="text-red-600 hover:text-red-900 eliminar">Eliminar</a>
                </td>
            `;

            listado.appendChild(row);

        });


        if (clientes.length >= 2) {

            btnAllDlt.classList.remove('hidden');

            btnEliminar.onclick =  async () => {
                const confirmar = confirm('Estas seguro que quieres eliminar todos los clientes?');

                if (confirmar) {
                    
                    await deleteBdAll();
                    await cargarCliente();

                    return;
                }
                console.log('No se elimino ningun cliente!');
            }    
            return;
        }
           btnAllDlt.classList.add('hidden');
        
        
    }

    function confirmarEliminar(e) {

        if(e.target.classList.contains('eliminar')){
            
            
            e.preventDefault()
            const idCliente = e.target.dataset.cliente;
            
            
            const confirmar = confirm('Desea eliminar "cliente?"');

            if (confirmar) {
                eliminarCliente(idCliente);
                
                return;
            }
            console.log('No se ha eliminado nada');
            
         }

    }

    

})();