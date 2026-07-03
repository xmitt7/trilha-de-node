// json-fs.js
const fs = require('fs');

const configuracao = {
  nome: 'Minha Aplicação',
  versao: '1.0.0',
  ativo: true,
  porta: 3000
};

// Salvar o objeto como JSON no arquivo
fs.writeFile('config.json', JSON.stringify(configuracao, null, 2), (err) => {
  if (err) {
    console.error('Erro ao salvar JSON:', err);
    return;
  }
  console.log('Arquivo config.json criado!');

  // Ler e converter o JSON de volta para objeto
  fs.readFile('config.json', 'utf8', (err, data) => {
    if (err) {
      console.error('Erro ao ler JSON:', err);
      return;
    }
    const config = JSON.parse(data);
    console.log('Configuração carregada:', config);
    console.log('Porta configurada:', config.porta);
  });
});