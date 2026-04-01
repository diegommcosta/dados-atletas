## dados-atletas

Projeto de certificação desenvolvido durante o curso **DevStart**.

### Sobre o projeto

A aplicação modela um atleta utilizando programação orientada a objetos e realiza o cálculo de diferentes parâmetros com base em seus dados.

O sistema recebe informações como nome, idade, peso, altura e notas, e a partir disso calcula e exibe:

* Categoria do atleta (com base na idade)
* Índice de Massa Corporal (IMC)
* Média válida das notas (desconsiderando a menor e a maior)

### Regras implementadas

**Categoria por idade:**

* Infantil: 9 a 11 anos
* Juvenil: 12 e 13 anos
* Intermediário: 14 e 15 anos
* Adulto: 16 a 30 anos
* Sem categoria: demais idades

**IMC:**

* Fórmula: `peso / (altura * altura)`

**Média válida:**

* Ordena as notas
* Remove a menor e a maior
* Calcula a média das três notas restantes

---

### Conceitos aplicados

* Programação orientada a objetos (POO)
* Criação de classes e métodos
* Encapsulamento de dados
* Manipulação de matrizes e objetos
* Ordenação com `.sort()`
* Fatiamento com `.slice()`
* Iteração com `.forEach()`
* Uso de estruturas condicionais com `if`, `else if` e `else`

---

### Tecnologias

* JavaScript (ES6+)

---

### Como executar

1. Clone o repositório:

```bash
git clone https://github.com/diegommcosta/dados-atletas
```

2. Acesse a pasta do projeto:

```bash
cd dados-atletas
```

3. Execute o arquivo com Node.js:

```bash
node dados-atletas.js
```

---

### O que se espera da saída

O programa irá exibir no console:

* Nome do atleta
* Idade
* Peso
* Altura
* Notas originais
* Categoria
* IMC
* Média válida
