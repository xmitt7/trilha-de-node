// buffers.js

// Cria um Buffer a partir de uma string
const texto = 'Olá, Node.js!';
const buffer = Buffer.from(texto, 'utf8');

console.log('Buffer (bytes):', buffer);
console.log('Buffer em hexadecimal:', buffer.toString('hex'));
console.log('Buffer em base64:', buffer.toString('base64'));

// Convertendo o Buffer de volta para string
const textoOriginal = buffer.toString('utf8');
console.log('Texto reconstruído:', textoOriginal);

// Criando um Buffer manualmente e alterando um byte
const buffer2 = Buffer.alloc(5); // 5 bytes zerados
buffer2.write('Node');
console.log('Buffer2:', buffer2);
console.log('Tamanho em bytes:', buffer2.length);