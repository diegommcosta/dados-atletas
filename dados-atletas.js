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
            return this.categoria = "Intermediária";
        } else if (this.idade <= 16) {
            return this.categoria = "Adulto";
        } else {
            return "Sem categoria"
        }
    }
    calculaIMC() {
        this.imc = this.peso / (this.altura * this.altura)
        return this.imc
    }
    calculaMediaValida() {

    }
    obtemNomeAtleta() {

    }
    obtemIdadeAtleta() {

    }
    obtemPesoAtleta() {

    }
    obtemNotasAtleta() {

    }
    obtemCategoria() {

    }
    obtemIMC() {

    }
    obtemMediaValida() {

    }
}