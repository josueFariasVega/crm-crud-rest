const url = 'http://localhost:4003/giuliano';


// para crear nuevo cliente
export const nuevoCliente = async cliente => {
    try {
        await fetch(url, {
            method: 'POST',
            body: JSON.stringify(cliente),
            headers: {
                'Content-Type' : 'application/json'
            }
        });

        window.location.href = 'index.html'
    } catch (error) {
        console.log(error);
        
    }
    
}

// para obtener cliente 

export const obtenerCliente = async () => {
    try {
        const resultado = await fetch(url);
        const cliente = await resultado.json();
        return cliente;

    } catch (error) {
        console.log(error);
        
    }
}

//Eliminar Cliente

export const eliminarCliente = async idCliente =>{
    try {
        await fetch(`${url}/${idCliente}`, {
            method: 'DELETE',
        });
    } catch (error) {
        console.log(error);
        
    }
}

//eliminar todos los clientes 

export const deleteBdAll = async () => {
    try {
        await fetch(`${url}`, {
            method: 'DELETE',
        })
        
    } catch (error) {
        console.log(error);
        
    }
}


// Editar Cliente
export async function  confirmarEditarCliente(id) {
    try {
        const resultado  = await fetch(`${url}/${id}`);
        const cliente = await resultado.json();
        return cliente;
        
    } catch (error) {
        console.log(error);
        
    }
}

//editar cliente

export const confirmarCambios = async cliente => {
    try {
            await fetch(`${url}/${cliente.id}`, {
            method: 'PUT',
            body : JSON.stringify(cliente),
            headers: {
                'Content-Type' : 'application/json'
            }
        });
        
    } catch (error) {
        console.log(error);
        
    }
}








/*const jsonServer = require('json-server');

// módulo nativo de Node.js para manejar rutas de archivos y carpetas de forma segura
const path = require('path');

//server: crea un nuevo servidor Express usando json-server.
const server      = jsonServer.create();
//router: crea rutas REST basadas en el archivo db.json (ahí están tus datos).
const router      = jsonServer.router(path.join(__dirname, 'db.json'));
//middlewares: agrega funciones útiles como: Un logger (registro de cada request en consola).
const middlewares = jsonServer.defaults();

// Esto le dice al servidor que use esas funcionalidades por defecto para todas las rutas.

server.use(middlewares);

// 3) Para poder leer req.body en los endpoints personalizados
server.use(jsonServer.bodyParser);

// 4) Endpoint personalizado: DELETE /giuliano vacía la colección entera
server.delete('/giuliano', (req, res) => {
  const db = router.db;
  db.set('giuliano', []).write();
  res.status(200).json({ mensaje: 'Todos los clientes fueron eliminados' });
});


// 5) Después de tus rutas custom, monta el router estándar
server.use(router);

// 6) Arranca el servidor en el puerto 4002
const PORT = 4002;
server.listen(PORT, () => {
  console.log(`JSON Server corriendo en http://localhost:${PORT}`);
});*/ 