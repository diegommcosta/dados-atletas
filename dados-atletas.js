class Atleta {
    constructor(nome, idade, peso, altura, notas) {
        this.nome = nome;
        this.idade = idade;
        this.peso = peso;
        this.altura = altura;
        this.notas = notas;
    }
    calculaCategoria() {
        this.categoria = "";
        if (this.idade >= 9 && this.idade <= 11) {
            return this.categoria = "Infantil";
        } else if (this.idade <= 13) {
            return this.categoria = "Juvenil";
        } else if (this.idade <= 15) {
            return this.categoria = "Intermediário";
        } else if (this.idade <= 30) {
            return this.categoria = "Adulto";
        } else {
            return this.categoria = "Sem categoria";
        }
    }
    calculaIMC() {
        this.imc = this.peso / (this.altura * this.altura);
        return this.imc;
    }
    calculaMediaValida() {
        this.notasOrdenadas = this.notas.slice().sort((a, b) => a - b);
        this.notasValidas = this.notasOrdenadas.slice(1, this.notas.length - 1);

        this.soma = 0;
        this.notasValidas.forEach(nota => {
            this.soma += nota;
        });

        return this.soma / this.notasValidas.length;
    }
    obtemNomeAtleta() {
        return this.nome;
    }
    obtemIdadeAtleta() {
        return this.idade;
    }
    obtemPesoAtleta() {
        return this.peso;
    }
    obtemNotasAtleta() {
        return this.notas;
    }
    obtemCategoria() {
        return this.calculaCategoria();
    }
    obtemIMC() {
        return this.calculaIMC();
    }
    obtemMediaValida() {
        return this.calculaMediaValida();
    }
}

// Declara o atleta
const atleta = new Atleta("Cesar Abascal", 30, 80, 1.70, [10, 9.34, 8.42, 10, 7.88]);

console.log("Nome: " + atleta.obtemNomeAtleta());
console.log("Idade: " + atleta.obtemIdadeAtleta());
console.log("Peso: " + atleta.obtemPesoAtleta());
console.log("Altura: " + atleta.altura);
console.log("Notas: " + atleta.obtemNotasAtleta());
console.log("Categoria: " + atleta.obtemCategoria());
console.log("IMC: " + atleta.obtemIMC());
console.log("Média válida: " + atleta.obtemMediaValida());