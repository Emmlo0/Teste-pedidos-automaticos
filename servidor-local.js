// Só para ver o site no computador: node site/servidor-local.js
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');

const pasta = __dirname;
const tipos = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript' };

http.createServer((req, res) => {
  const nome = decodeURIComponent(req.url.split('?')[0]);
  const arquivo = path.join(pasta, nome === '/' ? 'index.html' : nome);
  if (!arquivo.startsWith(pasta) || !fs.existsSync(arquivo) || fs.statSync(arquivo).isDirectory()) {
    res.writeHead(404);
    return res.end('não encontrado');
  }
  res.writeHead(200, { 'Content-Type': tipos[path.extname(arquivo)] || 'application/octet-stream' });
  fs.createReadStream(arquivo).pipe(res);
}).listen(4173, '127.0.0.1', () => console.log('http://127.0.0.1:4173'));
