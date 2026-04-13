// Seleciona todos os botões "Adicionar"
const botoesAdicionar = document.querySelectorAll('.adicionar');

// Lista de pedidos
const listaPedido = document.getElementById('lista-pedidos');

// Elemento do total
const totalElement = document.getElementById('total');

// Variável total
let total = 0;

// Evento de adicionar item
botoesAdicionar.forEach((botao) => {
  botao.addEventListener("click", () => {

    // Pega o card do produto
    const produto = botao.parentElement;

    // Nome do produto
    const nome = produto.querySelector('h3').innerText;

    // Preço do produto
    const preco = parseFloat(
      produto.querySelector('.preco').textContent.replace("R$", "").replace(",", ".")
    );

    // Cria item da lista
    const itemPedido = document.createElement('li');
    itemPedido.textContent = `${nome} - R$ ${preco.toFixed(2)}`;

    // Adiciona na lista
    listaPedido.appendChild(itemPedido);

    // Soma no total
    total += preco;

    // Atualiza total na tela
    totalElement.textContent = `Total: R$ ${total.toFixed(2)}`;
  });
});

// Botão finalizar
const botaoFinalizar = document.getElementById("finalizar-pedido");

botaoFinalizar.addEventListener("click", () => {
  alert("Pedido finalizado! " + totalElement.textContent);

  // Limpa tudo
  listaPedido.innerHTML = "";
  total = 0;
  totalElement.textContent = `Total: R$ ${total.toFixed(2)}`;
});