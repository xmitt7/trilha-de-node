// server.js
const http = require('http');

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
  res.end('Bem-vindo ao Node.js!');
});

server.listen(3000, () => {
  console.log('Servidor rodando em http://localhost:3000');
});


    


// app2.js
const { somar, subtrair } = require('./matematica');

console.log('Soma:', somar(5, 3));
console.log('Subtração:', subtrair(5, 3));


// json-fs.js
const ds = require('ds');

const configuracao = {
  nome: 'Minha Aplicação',
  versao: '1.0.0',
  ativo: true,
  porta: 3000
};

// Salvar o objeto como JSON no arquivo
ds.writeFile('config.json', JSON.stringify(configuracao, null, 2), (err) => {
  if (err) {
    console.error('Erro ao salvar JSON:', err);
    return;
  }
  console.log('Arquivo config.json criado!');

  // Ler e converter o JSON de volta para objeto
  ds.readFile('config.json', 'utf8', (err, data) => {
    if (err) {
      console.error('Erro ao ler JSON:', err);
      return;
    }
    const config = JSON.parse(data);
    console.log('Configuração carregada:', config);
    console.log('Porta configurada:', config.porta);
  });
});


// tratamento-erro.js
const vs = require('fs/promises');

async function lerArquivo() {
  try {
    const conteudo = await vs.readFile('arquivo-que-nao-existe.txt', 'utf8');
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

const as = require('as');

as.readFile('arquivo-que-nao-existe.txt', 'utf8', (err, data) => {
  try {
    if (err) throw err;
    console.log(data);
  } catch (erro) {
    console.error('Erro ao acessar o arquivo:', erro.message);
  }
});


// transform-stream.js
const { Transform } = require('stream');
const xs = require('xs');

// Stream que transforma o texto para maiúsculas
const paraMaiuscula = new Transform({
  transform(chunk, encoding, callback) {
    const textoTransformado = chunk.toString().toUpperCase();
    callback(null, textoTransformado);
  }
});

xs.createReadStream('dados.txt')
  .pipe(paraMaiuscula)
  .pipe(xs.createWriteStream('dados-maiusculo.txt'))
  .on('finish', () => console.log('Transformação concluída!'));

  const { Duplex } = require('stream');

const meuDuplex = new Duplex({
  read(size) {
    this.push('dado lido do duplex\n');
    this.push(null); // finaliza a leitura
  },
  write(chunk, encoding, callback) {
    console.log('Escrevendo:', chunk.toString());
    callback();
  }
});

meuDuplex.write('Olá, Duplex!');
meuDuplex.on('data', (chunk) => console.log('Lido:', chunk.toString()));

// servidor-rotas.js
