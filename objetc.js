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
    modelo: "classic",
    ano: 2006
};

console.log(`VENDE-SE CARRO, modelo: ${carro.modelo}`);

//LIVRO
const livro = {
    titulo: "Rosas no Inverno",
    autor: "Clarisse Lispector",
    paginas: 365
};

console.log(`O livro ${livro.titulo} foi escrito por ${livro.autor}`);

//ALUNO
const student = {
    nome: "João",
    idade: 17,
    endereco: {
        rua: "Rua das fofas",
        numero: 123,
        bairro: "centro"
    }
};

console.log(student.endereco.rua);

//PEDIDO
const pedido = {
    cliente: "Felipe", produto:
        ["camera nykon d7100",
            2500,
            "camera nykon d90",
            3000,
            "camera canon t3s",
            2900]
};//declaraçao de array com objeto

console.log(pedido.produto[2]);//acessando o segundo índice da array


// Crie um objeto filme com propriedades:

// titulo

// ano

// elenco: array com 3 nomes de atores
// Mostre: o primeiro e o último ator do elenco.

const filme = {titulo:"tropa de elite", ano:2008, elenco:["Wagner Moura", "André Ramiro", "Caio Junqueira"]};

console.log(filme.elenco[0]);//acessando dois indices de um array
console.log(filme.elenco[2]);//acessando dois indices de um array

console.log(filme.elenco[0], filme.elenco[2]); //acessando dois indices de um array

