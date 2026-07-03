// stream-arquivo-grande.js
const fs = require('fs');

// Cria um stream de leitura (lê em pedaços, não tudo de uma vez)
const readStream = fs.createReadStream('arquivo-grande.txt', {
  encoding: 'utf8',
  highWaterMark: 64 * 1024 // tamanho do "pedaço" (chunk): 64KB
});

let totalBytes = 0;

readStream.on('data', (chunk) => {
  totalBytes += chunk.length;
  console.log(`Recebido chunk de ${chunk.length} caracteres`);
});

readStream.on('end', () => {
  console.log(`Leitura finalizada. Total processado: ${totalBytes} caracteres`);
});

readStream.on('error', (err) => {
  console.error('Erro ao ler o arquivo:', err.message);
});

const fs = require('fs');

const leitura = fs.createReadStream('arquivo-grande.txt');
const escrita = fs.createWriteStream('copia-arquivo-grande.txt');

leitura.pipe(escrita);

escrita.on('finish', () => {
  console.log('Cópia concluída!');
});

leitura.on('error', (err) => console.error('Erro na leitura:', err));
escrita.on('error', (err) => console.error('Erro na escrita:', err));