// tratamento-erro.js
const fs = require('fs/promises');

async function lerArquivo() {
  try {
    const conteudo = await fs.readFile('arquivo-que-nao-existe.txt', 'utf8');
    console.log(conteudo);
  } catch (err) {
    if (err.code === 'ENOENT') {
      console.error('Erro: o arquivo não foi encontrado.');
    } else {
      console.error('Erro inesperado ao ler o arquivo:', err.message);
    }
  } finally {
    console.log('Tentativa de leitura finalizada.');
  }
}

lerArquivo();


const fs = require('fs');

fs.readFile('arquivo-que-nao-existe.txt', 'utf8', (err, data) => {
  try {
    if (err) throw err;
    console.log(data);
  } catch (erro) {
    console.error('Erro ao acessar o arquivo:', erro.message);
  }
});