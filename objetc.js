console.log("PRATICANDO CRIAÇÃO DE OBJETOS");

//PESSOA
const pessoa = {
    nome: "Felipe",
    idade: 19,
    profissao: "jovem aprendiz - eletrica"
};

console.log(`Meu nome é ${pessoa.nome} e trabalho como ${pessoa.profissao}`);

pessoa.cidade = "São Paulo";

console.log(`Meu nome é ${pessoa.nome}, trabalho como ${pessoa.profissao} e moro na cidade de ${pessoa.cidade}`);

//CARRO 
const carro = {
    marca: "corsa",
    modelo:"classic",
    ano: 2006
};

console.log(`VENDE-SE CARRO, modelo: ${carro.modelo}`);

//LIVRO

const livro = {
    titulo:"Rosas no Inverno",
    autor:"Clarisse Lispector",
    paginas: 365
};

console.log(`O livro ${livro.titulo} foi escrito por ${livro.autor}`);