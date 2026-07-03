// transform-stream.js
const { Transform } = require('stream');
const fs = require('fs');

// Stream que transforma o texto para maiúsculas
const paraMaiuscula = new Transform({
  transform(chunk, encoding, callback) {
    const textoTransformado = chunk.toString().toUpperCase();
    callback(null, textoTransformado);
  }
});

fs.createReadStream('dados.txt')
  .pipe(paraMaiuscula)
  .pipe(fs.createWriteStream('dados-maiusculo.txt'))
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