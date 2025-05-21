const jsonServer = require('json-server');
const path = require('path');
const server = jsonServer.create();
const router = jsonServer.router(path.join('db.json'));
const middlewares = jsonServer.defaults();

server.use(middlewares);
server.use(jsonServer.bodyParser);

server.delete('/giuliano', (req, res) => {
  const db = router.db;
  db.set('giuliano', []).write();
  res.status(200).json({ mensaje: 'Todos los clientes fueron eliminados' });
});

server.use(router);

const PORT = 4003;
server.listen(PORT, () => {
  console.log(`JSON Server corriendo en http://localhost:${PORT}`);
});
/*
  --- Uso en frontend ---
  Para eliminar todos los clientes basta con hacer:
  await fetch('http://localhost:4002/giuliano', { method: 'DELETE' });
*/