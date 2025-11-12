//1. Crie uma classe chamada Pessoa com os atributos nome e idade. Depois, crie dois objetos dessa classe e mostre os valores no console.
class pessoa{
    constructor(nome,idade){
        this.nome = nome,
        this.idade = idade
    }
    apresentar(){
        console.log(`Olá meu nome é ${this.nome} e eu tenho ${this.idade} anos`);
    }
}


// Na classe Pessoa, adicione um método apresentar() que retorne: "Ola meu nome é [nome] e tenho [idade] anos" Crie um objeto e chame o metodo
const joao = new pessoa("João","12");
const maria = new pessoa("Maria","10");

//Crie uma classe Calculadora com um metodo somar(a,b) e outro multiplicar(a,b)
class Calculadora{
    somar(a,b){
        return a + b;
    }

    multiplicar( a, b){
        return a * b;
    }
}

const calc = new Calculadora();


//Crie uma classe Turma que tenha um array alunos. Adicione metodos: -adicionarAluno(nome), -listarAlunos()
class turma {
    constructor(){
        this.alunos = [];
}
adicionarAluno(nome) {
    this.alunos.push(nome);

}

listarAlunos() {
    console.log(this.alunos);
}
}


const minhaSala = new turma();

minhaSala.adicionarAluno("Seu boneco");
minhaSala.adicionarAluno("Nerso da Capitinga");
minhaSala.adicionarAluno("Galeão Cumbica");
minhaSala.adicionarAluno("Professor Raimundo");

//Crie uma classe Funcionario com atributos nome e salario. Crie uma classe gerente que herda de funcionario e adiciona o atributo de departamento. Depois crie um objeto gerente e exiba todos os dados
class funcionario{
    constructor(nome, salario){
        this.nome = nome,
        this.salario = salario
    }
    mostrarDados(){
        console.log(this.nome,this.salario)
    }
}

//Adicione a classe funcionario um metodo mostrarDados() que retorna nome e salario. Na classe gerente, reaproivete o metodo da classe mae usando super.mostrarDados() e adicione o departamento
class gerente extends funcionario{
    constructor(nome, salario, departamento){
        super(nome, salario),
        super.mostrarDados(nome, salario)
        this.departamento = departamento
    }
    mostrarDados(){
        console.log(this.nome, this.salario, this.departamento)
    }
}

const gerencia = new gerente("Marta", 100000, "financeiro")

//Crie uma classe animal com um metodo fazer som. Crie dias subclasses: -cachorro imprime AUAU e gato imprime MIAU. Crie um array com objeto dos dois tipos e chame fazerSom() para cada um.
class animal{
    constructor(som){
        this.som = som
    }
    fazerSom(){
       console.log(this.som)
    }
}

class cachorro extends animal{
    constructor(som){
    super(som)
    }
}

class gato extends animal{
    constructor(som){
    super(som)
    }
}

const cachorrinho = new cachorro("Au,au");
const gatinho = new gato ("Miau")

const animaizinhos = [cachorrinho, gatinho] 


//Crie uma classe Veiculo com marca e ano. Crie uma classe Carro que herda de Veiculo e adiciona modelo. Use super() para chamar o construtor da classe mae

class veiculo{
    constructor(marca, ano){
        this.marca = marca,
        this.ano = ano
    }
}

class carro extends veiculo{
    constructor(marca, ano, modelo){
    super(constructor)
    this.modelo = modelo
}  carrinho(){
    console.log(`Vrum! eu sou um ${this.marca}, ${this.ano} e meu modelo é ${this.modelo}`)
}
}

const uno = new carro("Fiat", 1997, "Uno da escada")

//Crie uma classe Forma com o método area(). Crie duas subclasses: -Quadrado(com atributo lado) area = lado * lado, -triangulo(com base e altura) area = (base * altura) / 2. Crie objetos das duas classes e mostre a area de cada uma

class forma{
    area(){
        
    }
}

class quadrado extends forma{
    constructor(lado) {
        super();
        this.lado = lado
    }
    area(){
        const resultado = this.lado * this.lado;
        console.log(`Area: ${resultado}`);
    }
}

class triangulo extends forma{
    constructor(base, altura) {
        super();
        this.base = base
        this.altura = altura
    }

    area(){
        const resultado = (this.base * this.altura) / 2;
        console.log(`Area: ${resultado}`);
    }
}

const meuQuadrado = new quadrado (10);
const meuTriangulo = new triangulo (4,10);

// Crie: -classe transporte com atributo tipo e metodo mover(). -classe carro que herda de transporte e sobrescreve mover() para mostrar "O carro esta dirigindo". -classe aviao que herda de transporte e sobrescreve mover() para mostrar "O aviao esta voando". Crie objeto dos dois tipos e teste o metodo mover();

class transporte{
    constructor(tipo){
        this.tipo = tipo;
    }

    mover(){

    }
}

class terrestre extends transporte{
    constructor(tipo){
        super("terrestree");
    }
    mover(){
        console.log("O carro está dirigindo")
    }
}

class aviao extends transporte{
    constructor(tipo){
        super("aereo")
    }
    mover(){
        console.log("O avião está voando")
    }
}

const ferrari = new terrestre
const millennium = new aviao
