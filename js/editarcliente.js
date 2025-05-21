
import { confirmarEditarCliente, confirmarCambios } from './API.js'
import {validar, mostrarAlerta } from './funciones.js'
(function () {

    const nombreInput = document.querySelector('#nombre');
    const telefonoInput = document.querySelector('#telefono');
    const emailInput = document.querySelector('#email');
    const empresaInput = document.querySelector('#empresa');
    const idInput = document.querySelector('#id');



    document.addEventListener('DOMContentLoaded', async () =>{
        const parametrosURL = new URLSearchParams(window.location.search);
        const idCliente = parametrosURL.get('id');

        const clientesParaEditar  = await confirmarEditarCliente(idCliente);
        

        editarCliente(clientesParaEditar);

        const formulario = document.querySelector('#formulario');

        formulario.addEventListener('submit', validarCliente);

    })



    function editarCliente(clientes) {
       const {nombre, telefono, email, empresa, id} = clientes;
        
       nombreInput.value = nombre;
       telefonoInput.value = telefono;
       emailInput.value = email;
       empresaInput.value = empresa;
       idInput.value = id;
       
        
    }

    

    function validarCliente(e) {
        e.preventDefault();
        const cliente = {
                nombre:nombreInput.value,
                email:emailInput.value,
                telefono:telefonoInput.value,
                empresa:empresaInput.value,
                id: idInput.value
            }
            console.log(cliente);
            

        
            
            
            if (validar(cliente)) {
                mostrarAlerta('Todos los campos deben ser completados');
                
                return;
            }
            confirmarCambios(cliente)
    }

})();


