
//Exercıcio 1 Implemente uma funcao que receba uma lista de cores e, usando  map, altere a cor de fundo de cada elemento <li> de acordo com o seu ındice.

function pintarListaCores(listaCores) {
    const itens = document.querySelectorAll("#lista-cores li");
    listaCores.map((cor, i) => {
        if (itens[i]) itens[i].style.backgroundColor = cor;
    });
}

pintarListaCores(["red", "brown", "pink", "green"]);

//Exercıcio 2 Implemente uma funcao unfold que gere uma sequencia de numeros  a partir de uma semente inicial, onde cada elemento e o dobro do anterior, ate  que o valor ultrapasse 1024. Em seguida, use map para criar uma lista nao orde nada (<ul>) no DOM, em que cada elemento <li> exibe um dos valores gerados pela sequencia.


function gerarSequencia(dadoInicial) {
    const numeros = [];
    let atual = dadoInicial;
    while (atual <= 1024) {
        numeros.push(atual);
        atual *= 2;
    }
    return numeros;
}

function mostrarSequencia() {
    const container = document.createElement("ul");
    const resultado = gerarSequencia(1);

    resultado.map(valor => {
        const item = document.createElement("li");
        item.textContent = valor;
        container.appendChild(item);
    });

    const destino = document.getElementById("ex2");
    if (destino) destino.appendChild(container);
}

mostrarSequencia();

//Exercıcio 3 Usando a funcao filter, selecione apenas os numeros pares de  uma lista de inteiros gerados de 1 a 50 usando unfold. Em seguida, exiba esses valores (usando forEach) em uma lista (<ul>) no DOM, onde cada elemento <li> apresenta o n´umero correspondente.


function criarSequenciaAte(limite) {
    return Array.from({ length: limite }, (_, i) => i + 1);
}

function listarNumerosPares() {
    const lista = document.createElement("ul");
    const numeros = criarSequenciaAte(50);
    const pares = numeros.filter(n => n % 2 === 0);

    pares.forEach(numero => {
        const li = document.createElement("li");
        li.textContent = numero;
        lista.appendChild(li);
    });

    const destino = document.getElementById("ex3");
    if (destino) destino.appendChild(lista);
}

listarNumerosPares();

//Exercıcio 4 Implemente uma funcao que use o reduce para concatenar todos os conteudos texto de todas as divs de uma pagina.

function juntarConteudoDasDivs() {
    const todasDivs = document.querySelectorAll("div");
    const texto = Array.from(todasDivs).reduce(
        (acc, div) => acc + " " + div.textContent,
        ""
    );
    const destino = document.getElementById("junto");
    if (destino) destino.textContent = texto.trim();
}

juntarConteudoDasDivs();

//Exercıcio 5 Implemente uma funcao que, a partir de uma lista de objetos rep resentando alunos e suas notas, utilize filter para selecionar apenas os alunos com nota maior ou igual a 7, e entao aplique map para exibir seus nomes em elementos li dentro de uma lista nao ordenada no DOM.

function mostrarAprovados() {
    const alunos = [
        { nome: "Ana", nota: 9 },
        { nome: "Bruno", nota: 6 },
        { nome: "Carla", nota: 7.5 },
        { nome: "Diego", nota: 4 }
    ];

    const aprovados = alunos.filter(a => a.nota >= 7);
    const lista = document.createElement("ul");

    aprovados.map(a => {
        const li = document.createElement("li");
        li.textContent = a.nome;
        lista.appendChild(li);
    });

    const destino = document.getElementById("ex5");
    if (destino) destino.appendChild(lista);
}

mostrarAprovados();


//Exercıcio 6 Implemente uma funcao que, a partir de uma lista de objetos representando produtos (com campos nome, preco e quantidade), utilize filter para selecionar apenas os produtos com quantidade maior que 5, e entao aplique reduce para calcular o valor total do estoque (multiplique o pre¸co pela quantidade de todos os produtos e depois some tudo). Em seguida, insira no DOM um elemento p que exiba o este valor

function gerarRelatorioEstoque() {
    const produtos = [
        { nome: "Caneta", preco: 2, quantidade: 10 },
        { nome: "Caderno", preco: 15, quantidade: 3 },
        { nome: "Lápis", preco: 1.5, quantidade: 20 },
        { nome: "Mochila", preco: 80, quantidade: 2 }
    ];

    const filtrados = produtos.filter(p => p.quantidade > 5);
    const total = filtrados.reduce(
        (soma, p) => soma + p.preco * p.quantidade,
        0
    );

    const p = document.createElement("p");
    p.textContent = `Valor total do estoque: R$ ${total.toFixed(2)}`;

    const destino = document.getElementById("ex6");
    if (destino) destino.appendChild(p);
}

gerarRelatorioEstoque();
