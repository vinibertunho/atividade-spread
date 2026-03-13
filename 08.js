const produto = {
    nome: 'Notebook',
    preco: 3000,
};

const precoAtualizado = { ...produto, preco: 3500 };

console.log(precoAtualizado);
