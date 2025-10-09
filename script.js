//para criar um object é só abrir {}
const meu_objeto = {    
    nome:"Felipe",
    idade: 19,
    endereco: "rua bolinho",
    namoro: true,
    estuda: true,
    empregado: false
}

console.log(meu_objeto);

console.log(typeof meu_objeto);

console.log("a"*2); 
//valor retornara NaN

console.log(1/0);
//retornara um tipo infinity do tipo number

console.log(Math.PI);
console.log(Math.LOG2E);
//biblioteca matematica

console.log("escap\"e")
//usar "" dentro de uma string precisa de uma \antes, \"

console.log(1, typeof 1);
console.log(true, typeof true)
console.log("string + number", "a"+2, typeof ("a"+2))
//exibe o tipo de dado

console.log([1,2,3]);
console.log(["felipe", {curso:"ds", materia:"pam"}]);
console.log([1,"felipe"]);
//uso e criação de arrays

console.log(Date());//retorna a data atual/corrente
console.log(new Date(2006, 2, 18)); //define uma data especifica (no js 0=janeiro, 1=fevereiro...)
console.log(new Date(2006, 2, 18, 22, 10, 18)); //define uma data especifica e hora (no js 0=janeiro, 1=fevereiro...)


const people = "Professor";
let info_people = {
    name: "Felipe",
    age: 19,
    location: {
        cep: "03898-00",
        logradouro: "Rua Bolinho",
        numero: 2303,
        cidade: "São Paulo" 
    }
};

info_people.estado = "SP"

console.log(`A pessoa é ${people}`); //interpolação da variavel people com texto
console.log(`Detalhes do ${people}: ${JSON.stringify(info_people)}`) //interpolação do objeto info_people com texto 
// (para exibir um objeto no console, é preciso usar ${JSON.stringify(info_people)})

console.log(`A pessoa se chama ${info_people.name} e reside na cidade de ${info_people.location.cidade} e no estado de ${info_people.estado}`);//acessando uma propriedade específica de um objeto

console.log(info_people);

//criação e declaração de array
const persons = ["Felipe", "Karen", "Angel", "Dexter"];

persons[1] = "Yogi" //altere a propriedade do índice 

console.log(persons);