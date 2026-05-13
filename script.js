let Livros = require('./ListaLivros')
let maisBarato = 0;

for (let atual = 0; atual < Livros.length; atual++){
    if(Livros [atual].preco < Livros[maisBarato].preco){
     maisBarato = atual;
    }
}
console.log(`O livro mais barato custa: ${Livros[maisBarato].preco} Mangos e se chama ${Livros[maisBarato].titulo}`);