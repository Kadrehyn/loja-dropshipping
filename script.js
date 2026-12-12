// TudoAqui Store — catálogo, filtros, busca e carrinho (tudo local, sem servidor).
// O checkout é uma SIMULAÇÃO: nenhum pedido é criado e nada é cobrado.
(function () {
  "use strict";

  var NICHOS = {
    eletronicos: "Eletrônicos e gadgets",
    moda: "Moda e acessórios",
    casa: "Casa e decoração",
    pets: "Pets",
    beleza: "Beleza e cuidados"
  };

  var PRODUTOS = [
    // Eletrônicos e gadgets
    { id: 1, nicho: "eletronicos", emoji: "🎧", nome: "Fone Bluetooth Pro", preco: 89.90, precoAntigo: 149.90, descricao: "Fone sem fio com cancelamento de ruído, até 30h de bateria e microfone embutido." },
    { id: 2, nicho: "eletronicos", emoji: "⌚", nome: "Smartwatch Fit Pulse", preco: 129.90, precoAntigo: 199.90, descricao: "Relógio inteligente com monitor de passos, batimentos e notificações do celular." },
    { id: 3, nicho: "eletronicos", emoji: "🔋", nome: "Carregador Portátil 10000mAh", preco: 69.90, precoAntigo: 109.90, descricao: "Power bank compacto com 2 saídas USB e carregamento rápido." },
    { id: 4, nicho: "eletronicos", emoji: "📱", nome: "Suporte de Celular Articulado", preco: 39.90, precoAntigo: 59.90, descricao: "Suporte de mesa ajustável para celular e tablet, ideal para vídeos e chamadas." },
    // Moda e acessórios
    { id: 5, nicho: "moda", emoji: "👕", nome: "Camiseta Básica Premium", preco: 49.90, precoAntigo: 79.90, descricao: "Camiseta 100% algodão, corte confortável, disponível em várias cores." },
    { id: 6, nicho: "moda", emoji: "🧢", nome: "Boné Trucker Ajustável", preco: 44.90, precoAntigo: 69.90, descricao: "Boné com tela traseira e aba curva, ajuste universal." },
    { id: 7, nicho: "moda", emoji: "🕶️", nome: "Óculos de Sol Estilo Aviador", preco: 59.90, precoAntigo: 99.90, descricao: "Óculos com proteção UV400 e armação leve, acompanha case." },
    { id: 8, nicho: "moda", emoji: "🎒", nome: "Mochila Urbana Impermeável", preco: 119.90, precoAntigo: 179.90, descricao: "Mochila com bolso para notebook de até 15,6 polegadas e porta USB externo." },
    // Casa e decoração
    { id: 9, nicho: "casa", emoji: "💡", nome: "Luminária LED de Mesa", preco: 79.90, precoAntigo: 129.90, descricao: "Luminária com 3 tons de luz e brilho ajustável por toque." },
    { id: 10, nicho: "casa", emoji: "🕯️", nome: "Vela Aromática Lavanda 200g", preco: 34.90, precoAntigo: 54.90, descricao: "Vela perfumada de lavanda com pavio de algodão, queima de até 40 horas." },
    { id: 11, nicho: "casa", emoji: "🖼️", nome: "Quadro Decorativo Abstrato", preco: 89.90, precoAntigo: 139.90, descricao: "Quadro em canvas 40x60cm, pronto para pendurar, várias estampas." },
    { id: 12, nicho: "casa", emoji: "☕", nome: "Caneca de Cerâmica 350ml", preco: 29.90, precoAntigo: 49.90, descricao: "Caneca de cerâmica resistente, ideal para café, chá e chocolate quente." },
    // Pets
    { id: 13, nicho: "pets", emoji: "🐶", nome: "Cama Conforto para Cães", preco: 99.90, precoAntigo: 159.90, descricao: "Cama macia e lavável para cães de porte pequeno e médio." },
    { id: 14, nicho: "pets", emoji: "🦴", nome: "Kit Brinquedos para Cães (3 peças)", preco: 44.90, precoAntigo: 69.90, descricao: "Kit com bola, corda e mordedor resistente, para cães de todos os tamanhos." },
    { id: 15, nicho: "pets", emoji: "🐱", nome: "Arranhador Torre para Gatos", preco: 129.90, precoAntigo: 199.90, descricao: "Torre arranhadora com 3 andares e bolinha, para gatos brincarem e descansarem." },
    { id: 16, nicho: "pets", emoji: "🥣", nome: "Comedouro Duplo Antiderrapante", preco: 39.90, precoAntigo: 59.90, descricao: "Comedouro duplo em inox com base antiderrapante, para ração e água." },
    // Beleza e cuidados
    { id: 17, nicho: "beleza", emoji: "💄", nome: "Kit Pincéis de Maquiagem (12 peças)", preco: 59.90, precoAntigo: 99.90, descricao: "Kit com 12 pincéis macios para rosto e olhos, com bolsa organizadora." },
    { id: 18, nicho: "beleza", emoji: "🧴", nome: "Sérum Facial Vitamina C 30ml", preco: 49.90, precoAntigo: 89.90, descricao: "Sérum facial com vitamina C, para uma pele mais iluminada e uniforme." },
    { id: 19, nicho: "beleza", emoji: "💅", nome: "Kit Manicure Profissional", preco: 69.90, precoAntigo: 109.90, descricao: "Kit com alicate, lixas, espátula e cortador, em estojo organizador." },
    { id: 20, nicho: "beleza", emoji: "🪮", nome: "Escova Alisadora de Cabelo", preco: 109.90, precoAntigo: 169.90, descricao: "Escova elétrica com temperatura ajustável, alisa e modela em poucos minutos." }
  ];

  var gradeEl = document.getElementById("grade");
  var buscaEl = document.getElementById("busca");
  var resultadoEl = document.getElementById("resultado-busca");
  var painelEl = document.getElementById("carrinho-painel");
  var itensEl = document.getElementById("itens-carrinho");
  var totalEl = document.getElementById("total-carrinho");
  var contadorEl = document.getElementById("contador-carrinho");
  var avisoEl = document.getElementById("checkout-aviso");
  var resumoEl = document.getElementById("resumo-pedido");

  var nichoAtual = "todos";
  var carrinho = {}; // id -> quantidade

  function reais(valor) {
    return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
  }

  function produtosFiltrados() {
    var termo = buscaEl.value.trim().toLowerCase();
    return PRODUTOS.filter(function (p) {
      var noNicho = nichoAtual === "todos" || p.nicho === nichoAtual;
      var naBusca = !termo || (p.nome + " " + p.descricao).toLowerCase().indexOf(termo) !== -1;
      return noNicho && naBusca;
    });
  }

  function renderizar() {
    var lista = produtosFiltrados();
    gradeEl.innerHTML = "";
    if (!lista.length) {
      resultadoEl.textContent = "Nenhum produto encontrado. Tente outra busca ou outro nicho.";
      return;
    }
    resultadoEl.textContent = lista.length + (lista.length === 1 ? " produto encontrado." : " produtos encontrados.");
    lista.forEach(function (p) {
      var card = document.createElement("article");
      card.className = "produto";
      var imagem = document.createElement("div");
      imagem.className = "produto-imagem";
      imagem.textContent = p.emoji;
      imagem.setAttribute("aria-hidden", "true");
      var corpo = document.createElement("div");
      corpo.className = "produto-corpo";
      var nicho = document.createElement("span");
      nicho.className = "nicho";
      nicho.textContent = NICHOS[p.nicho];
      var titulo = document.createElement("h3");
      titulo.textContent = p.nome;
      var desc = document.createElement("p");
      desc.className = "descricao";
      desc.textContent = p.descricao;
      var precos = document.createElement("div");
      precos.className = "precos";
      var antigo = document.createElement("span");
      antigo.className = "preco-antigo";
      antigo.textContent = reais(p.precoAntigo);
      var preco = document.createElement("span");
      preco.className = "preco";
      preco.textContent = reais(p.preco);
      precos.appendChild(antigo);
      precos.appendChild(preco);
      var botao = document.createElement("button");
      botao.className = "botao adicionar";
      botao.textContent = "Adicionar ao carrinho";
      botao.addEventListener("click", function () {
        carrinho[p.id] = (carrinho[p.id] || 0) + 1;
        atualizarCarrinho();
      });
      corpo.appendChild(nicho);
      corpo.appendChild(titulo);
      corpo.appendChild(desc);
      corpo.appendChild(precos);
      corpo.appendChild(botao);
      card.appendChild(imagem);
      card.appendChild(corpo);
      gradeEl.appendChild(card);
    });
  }

  function totalCarrinho() {
    var total = 0;
    var quantidade = 0;
    Object.keys(carrinho).forEach(function (id) {
      var produto = PRODUTOS.find(function (p) { return p.id === Number(id); });
      if (produto) {
        total += produto.preco * carrinho[id];
        quantidade += carrinho[id];
      }
    });
    return { total: total, quantidade: quantidade };
  }

  function atualizarCarrinho() {
    var resumo = totalCarrinho();
    contadorEl.textContent = String(resumo.quantidade);
    totalEl.textContent = reais(resumo.total);
    itensEl.innerHTML = "";
    if (!resumo.quantidade) {
      var vazio = document.createElement("li");
      vazio.textContent = "Seu carrinho está vazio.";
      itensEl.appendChild(vazio);
      return;
    }
    Object.keys(carrinho).forEach(function (id) {
      var produto = PRODUTOS.find(function (p) { return p.id === Number(id); });
      var qtd = carrinho[id];
      if (!produto || !qtd) return;
      var item = document.createElement("li");
      var texto = document.createElement("span");
      texto.textContent = produto.emoji + " " + produto.nome + " × " + qtd + " — " + reais(produto.preco * qtd);
      var remover = document.createElement("button");
      remover.className = "remover";
      remover.textContent = "Remover";
      remover.setAttribute("aria-label", "Remover " + produto.nome + " do carrinho");
      remover.addEventListener("click", function () {
        delete carrinho[id];
        atualizarCarrinho();
      });
      item.appendChild(texto);
      item.appendChild(remover);
      itensEl.appendChild(item);
    });
  }

  document.querySelectorAll(".filtro").forEach(function (botao) {
    botao.addEventListener("click", function () {
      document.querySelectorAll(".filtro").forEach(function (b) { b.classList.remove("ativo"); });
      botao.classList.add("ativo");
      nichoAtual = botao.dataset.nicho;
      renderizar();
    });
  });

  buscaEl.addEventListener("input", renderizar);

  document.getElementById("abrir-carrinho").addEventListener("click", function () {
    avisoEl.hidden = true;
    painelEl.hidden = false;
  });
  document.getElementById("fechar-carrinho").addEventListener("click", function () {
    painelEl.hidden = true;
  });
  painelEl.addEventListener("click", function (evento) {
    if (evento.target === painelEl) painelEl.hidden = true;
  });

  document.getElementById("finalizar-compra").addEventListener("click", function () {
    var resumo = totalCarrinho();
    if (!resumo.quantidade) {
      resumoEl.textContent = "Seu carrinho está vazio. Adicione um produto antes de finalizar.";
    } else {
      var itens = Object.keys(carrinho).map(function (id) {
        var produto = PRODUTOS.find(function (p) { return p.id === Number(id); });
        return produto.nome + " × " + carrinho[id];
      }).join("; ");
      resumoEl.textContent = itens + ". Total: " + reais(resumo.total) + (resumo.total >= 149 ? " — frete grátis!" : " — frete a calcular no checkout real.");
    }
    avisoEl.hidden = false;
  });

  renderizar();
  atualizarCarrinho();
})();
