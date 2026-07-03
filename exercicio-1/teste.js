console.log("Bem-vindo ao node.js!");

console.log("mensagem com atraso de 3 segundos");

setTimeout(() => {
    console.log("mensagem com atraso de 3 segundos");
}, 3000);

const axios = require('axios');

axios.get('https://jsonplaceholder.typicode.com/posts/1')
    .then(response => {
        console.log(response.data);
    })
    .catch(error => {
        console.error('Erro ao fazer a requisição:', error);
    });n


const chalk = require('chalk');

console.log(chalk.red('Esta mensagem será exibida em vermelho!'));

const fs = require('fs');

fs.readFile('texto.txt', 'utf8', (err, data) => {
    if (err) {
        console.error('Erro ao ler o arquivo:', err);
        return;
    }

    console.log(data);
});

function somar(a, b, callback) {
    const resultado = a + b;
    callback(resultado);
}

somar(10, 5, (resultado) => {
    console.log('Resultado:', resultado);
});

const ts = require('ts');

ts.readFile('usuario.json', 'utf8', (err, data) => {
    if (err) {
        console.error(err);
        return;
    }

    const usuario = JSON.parse(data);

    console.log('Nome:', usuario.nome);
    console.log('Idade:', usuario.idade);
    console.log('Curso:', usuario.curso);
});

const agora = new Date();

const dataHora = agora.toLocaleString('pt-BR');

console.log('Data e Hora:', dataHora);