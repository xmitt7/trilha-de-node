const http = require('http');

const server = http.createServer((req, res) => {
  res.setHeader('Content-Type', 'text/plain; charset=utf-8');

  if (req.url === '/' && req.method === 'GET') {
    res.writeHead(200);
    res.end('Página inicial');
  } else if (req.url === '/sobre' && req.method === 'GET') {
    res.writeHead(200);
    res.end('Página Sobre');
  } else if (req.url === '/contato' && req.method === 'GET') {
    res.writeHead(200);
    res.end('Página de Contato');
  } else {
    res.writeHead(404);
    res.end('Rota não encontrada (404)');
  }
});

server.listen(3001, () => {
  console.log('Servidor rodando em http://localhost:3000');
});