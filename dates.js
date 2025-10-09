// const dateString = new Date("3 18 2006 13:26:09");
// console.log(`dateString: ${dateString}`);

const date = new Date(2006, 2, 19);
console.log(`date: ${date}`);

const dateYear = new Date(2001, 1);
console.log(`dateYear: ${dateYear}`);

const hoje = new Date();//define a data equivalente ao do navegador
const novaData = new Date(2006, 2, 18);//define a data pelo padrão (aaaa, mm, dd, hh, mm, ss, ms) --> MES (0=JAN, 1=FEB, 2=MAR...)
const dataString = new Date("2006/3/18");//define a data correspondente a string
const dataMilisegundos = new Date(515184495589);//define a data somando os milisegundos declarados a partir de 01/01/1970

console.log(`A data atual é: ${hoje}\n`);
console.log(`A nova data é: ${novaData}\n`);
console.log(`A data em string é: ${dataString}\n`);
console.log(`A data em milisegundos a partir de 01 janeiro de 1970: ${dataMilisegundos}\n`);

console.log(`O ano da data em milisegundos é: ${dataMilisegundos.getFullYear()}\n`); //getter do ano definido na instancia
console.log(`O dia do mês da data em milisegundos é: ${dataMilisegundos.getDate()} e o mês é ${dataMilisegundos.getMonth()}\n `);// getter do dia do mes e do mes definido na instancia
console.log(`O horário da data em milisegundos é: ${dataMilisegundos.getHours()}:${dataMilisegundos.getMinutes()}h`);//getter da hora e do minuto definido na instancia

function alterDate(){
    `${hoje.setMonth(11)}`;//seta o mes escolhido
    `${novaData.setFullYear(2020)}`;//seta o ano escolhido
    `${dataString.setHours(23)}`//seta as horas escolhidas

    console.log(`O novo mes é: ${hoje.getMonth()}`)
    console.log(`O novo ano é:${novaData.getFullYear()}`)
    console.log(`A nova hora é: ${dataString.getHours()}`)
}

// Crie uma variável dataAtual que armazene a data e hora atual.
// Exiba no console.
// Mostre apenas o ano atual no console (use getFullYear()).
// Mostre apenas o mês atual (lembre-se: o JavaScript começa o mês em 0 = janeiro).
// Mostre apenas o dia do mês (ex: 8, 15, 30).
// Mostre apenas o dia da semana (domingo = 0, segunda = 1...).
// Crie uma data específica:

const meses = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"]
const semana = ["domingo", "segunda","terça","quarta","quinta","sexta","sábado"];
const newDataAtual = new Date();

console.log(newDataAtual);
console.log(`O mês atual é: ${meses[newDataAtual.getMonth()]}`);//começa com abrindo a interpolação, dps com o array [dentro do array vem o nome da variavel e o metodo]
console.log(`O dia do mês é: ${newDataAtual.getDate()}`);
console.log(`O dia da semana é: ${semana[newDataAtual.getDay()]}`);

//




