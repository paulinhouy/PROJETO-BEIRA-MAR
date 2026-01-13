let carrinho = [];

document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".btn-add").forEach(btn => {
    btn.addEventListener("click", () => {
      const nome = btn.dataset.nome;
      const preco = Number(btn.dataset.preco);
      adicionarCarrinho(nome, preco);
    });
  });
});

function adicionarCarrinho(nome, preco) {
  const item = carrinho.find(p => p.nome === nome);
  item ? item.qtd++ : carrinho.push({ nome, preco, qtd: 1 });
  atualizarCarrinho();
}

function atualizarCarrinho() {
  document.getElementById("qtdCarrinho").innerText =
    carrinho.reduce((s, p) => s + p.qtd, 0);

  const lista = document.getElementById("listaCarrinho");
  const totalEl = document.getElementById("total");

  lista.innerHTML = "";
  let total = 0;

  carrinho.forEach(p => {
    total += p.preco * p.qtd;
    lista.innerHTML += `<li>${p.nome} x${p.qtd}</li>`;
  });

  totalEl.innerText = `Total: R$ ${total.toFixed(2)}`;
}

function abrirCarrinho() {
  document.getElementById("modalCarrinho").style.display = "flex";
}

function fecharCarrinho() {
  document.getElementById("modalCarrinho").style.display = "none";
}

function finalizarPedido() {
  if (!carrinho.length) {
    alert("Carrinho vazio!");
    return;
  }

  let msg = "Pedido artesan:\n";
  carrinho.forEach(p => {
    msg += `- ${p.nome} x${p.qtd}\n`;
  });

  const telefone = "5585991822601"; // 🔴 TROQUE PARA SEU NÚMERO
  const url = `https://wa.me/${telefone}?text=${encodeURIComponent(msg)}`;

  window.open(url, "_blank");
}
