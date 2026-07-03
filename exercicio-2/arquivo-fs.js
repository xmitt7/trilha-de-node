// arquivo-fs.js
const fs = require('fs');

// Criar (escrever) um arquivo
fs.writeFile('dados.txt', 'Olá, este é um arquivo criado com Node.js!', (err) => {
  if (err) {
    console.error('Erro ao criar o arquivo:', err);
    return;
  }
  console.log('Arquivo criado com sucesso!');

  // Ler o arquivo depois de criado
  fs.readFile('dados.txt', 'utf8', (err, conteudo) => {
    if (err) {
      console.error('Erro ao ler o arquivo:', err);
      return;
    }
    console.log('Conteúdo do arquivo:', conteudo);
  });
});

const fs = require('fs/promises');

async function criarELer() {
  try {
    await fs.writeFile('dados.txt', 'Conteúdo via Promises');
    const conteudo = await fs.readFile('dados.txt', 'utf8');
    console.log('Conteúdo:', conteudo);
  } catch (err) {
    console.error('Erro:', err);
  }
}

criarELer();