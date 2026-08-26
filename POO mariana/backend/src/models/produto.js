console.log("Criando classes")

// criar classes (molde)

class Produto {
    id;
    nome;
    ativo;
    
// metodo construtor especial
constructor(id,nome){
    this.id = id;
    this.nome = nome;
    this.ativo = true
}

}
// instanciando = contruir um objeto
const p1 = new Produto(1, "Livro");
const p2 = new Produto(2, "Marca-página");

console.log(p1);
console.log(p2);

console.log(p1);
p1.nome = "Livro";
console.log(p1);
console.log(p2);
p2.ativo = false;
console.log(p2);
console.log("Nome Produto: " + p2.nome + " - status: " + p2.ativo)



