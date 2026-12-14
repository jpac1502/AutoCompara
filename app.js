const selectCarro1 = document.getElementById("select-carro-1");
const selectCarro2 = document.getElementById("select-carro-2");
const resultadoModelos = document.getElementById("resultado-modelos");
const btnInverter = document.getElementById("btn-inverter");

const selectMarca1 = document.getElementById("select-marca-1");
const selectMarca2 = document.getElementById("select-marca-2");
const resultadoMarcas = document.getElementById("resultado-marcas");

const botoesAba = document.querySelectorAll(".aba-btn");
const secoes = document.querySelectorAll(".secao");

function formatarMoeda(valor) {
  return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 });
}

function popularSelects() {
  CARROS.forEach((carro) => {
    const texto = `${carro.marca} ${carro.modelo} (${carro.ano})`;
    selectCarro1.add(new Option(texto, carro.id));
    selectCarro2.add(new Option(texto, carro.id));
  });

  MARCAS.forEach((marca) => {
    selectMarca1.add(new Option(marca.nome, marca.id));
    selectMarca2.add(new Option(marca.nome, marca.id));
  });

  const params = new URLSearchParams(window.location.search);
  const c1 = params.get("c1");
  const c2 = params.get("c2");

  selectCarro1.value = CARROS.some((c) => c.id === c1) ? c1 : CARROS[0].id;
  selectCarro2.value = CARROS.some((c) => c.id === c2) ? c2 : CARROS[1].id;

  selectMarca1.value = MARCAS[0].id;
  selectMarca2.value = MARCAS[1].id;
}

function atualizarUrl() {
  const url = new URL(window.location);
  url.searchParams.set("c1", selectCarro1.value);
  url.searchParams.set("c2", selectCarro2.value);
  window.history.replaceState({}, "", url);
}

function renderizarCardCarro(carro, rival) {
  const ganhouPreco = carro.preco < rival.preco ? "vencedor" : "";
  const ganhouPotencia = carro.potencia > rival.potencia ? "vencedor" : "";
  const ganhouCidade = carro.consumoCidade > rival.consumoCidade ? "vencedor" : "";
  const ganhouEstrada = carro.consumoEstrada > rival.consumoEstrada ? "vencedor" : "";
  const ganhouMala = carro.portaMalas > rival.portaMalas ? "vencedor" : "";

  const listaPositivos = carro.positivos.map((item) => `<li>+ ${item}</li>`).join("");
  const listaNegativos = carro.negativos.map((item) => `<li>- ${item}</li>`).join("");

  const infoFipe = carro.codigoFipe
    ? `<div class="meta-fipe">FIPE ${carro.codigoFipe} • Ref. ${carro.mesReferencia}</div>`
    : "";

  return `
    <article class="card-veiculo">
      <div class="card-header">
        <span class="badge-marca">${carro.marca}</span>
        <h2>${carro.modelo} (${carro.ano})</h2>
        <div class="preco-fipe ${ganhouPreco}">${formatarMoeda(carro.preco)}</div>
        ${infoFipe}
      </div>

      <ul class="lista-specs">
        <li>
          <span class="spec-label">Motor</span>
          <span class="spec-valor">${carro.motor}</span>
        </li>
        <li class="${ganhouPotencia}">
          <span class="spec-label">Potência</span>
          <span class="spec-valor">${carro.potencia} cv</span>
        </li>
        <li>
          <span class="spec-label">Câmbio</span>
          <span class="spec-valor">${carro.cambio}</span>
        </li>
        <li class="${ganhouCidade}">
          <span class="spec-label">Consumo Cidade (Gas.)</span>
          <span class="spec-valor">${carro.consumoCidade} km/l</span>
        </li>
        <li class="${ganhouEstrada}">
          <span class="spec-label">Consumo Estrada (Gas.)</span>
          <span class="spec-valor">${carro.consumoEstrada} km/l</span>
        </li>
        <li class="${ganhouMala}">
          <span class="spec-label">Porta-malas</span>
          <span class="spec-valor">${carro.portaMalas} litros</span>
        </li>
      </ul>

      <div class="bloco-pontos positivos">
        <h3>Pontos Positivos</h3>
        <ul class="lista-pontos">${listaPositivos}</ul>
      </div>

      <div class="bloco-pontos negativos">
        <h3>Pontos Negativos / Atenção</h3>
        <ul class="lista-pontos">${listaNegativos}</ul>
      </div>
    </article>
  `;
}

function renderizarComparacaoModelos() {
  const carro1 = CARROS.find((c) => c.id === selectCarro1.value);
  const carro2 = CARROS.find((c) => c.id === selectCarro2.value);

  resultadoModelos.innerHTML =
    renderizarCardCarro(carro1, carro2) +
    renderizarCardCarro(carro2, carro1);

  atualizarUrl();
}

function renderizarCardMarca(marca, rival) {
  const ganhouManut = marca.manutencaoNota > rival.manutencaoNota ? "vencedor" : "";
  const ganhouRevenda = marca.revendaNota > rival.revendaNota ? "vencedor" : "";
  const ganhouRede = marca.redeNota > rival.redeNota ? "vencedor" : "";
  const ganhouPos = marca.posVendaNota > rival.posVendaNota ? "vencedor" : "";

  const listaPositivos = marca.positivos.map((item) => `<li>+ ${item}</li>`).join("");
  const listaNegativos = marca.negativos.map((item) => `<li>- ${item}</li>`).join("");

  return `
    <article class="card-veiculo">
      <div class="card-header">
        <span class="badge-marca">${marca.pais}</span>
        <h2>${marca.nome}</h2>
      </div>

      <ul class="lista-specs">
        <li class="${ganhouManut}">
          <span class="spec-label">Manutenção (${marca.manutencaoNota}/10)</span>
          <span class="spec-valor">${marca.manutencaoTexto}</span>
        </li>
        <li class="${ganhouRevenda}">
          <span class="spec-label">Revenda (${marca.revendaNota}/10)</span>
          <span class="spec-valor">${marca.revendaTexto}</span>
        </li>
        <li class="${ganhouRede}">
          <span class="spec-label">Rede (${marca.redeNota}/10)</span>
          <span class="spec-valor">${marca.redeTexto}</span>
        </li>
        <li class="${ganhouPos}">
          <span class="spec-label">Pós-venda (${marca.posVendaNota}/10)</span>
          <span class="spec-valor">${marca.posVendaTexto}</span>
        </li>
      </ul>

      <div class="bloco-pontos positivos">
        <h3>Pontos Fortes da Marca</h3>
        <ul class="lista-pontos">${listaPositivos}</ul>
      </div>

      <div class="bloco-pontos negativos">
        <h3>Pontos Fracos da Marca</h3>
        <ul class="lista-pontos">${listaNegativos}</ul>
      </div>
    </article>
  `;
}

function renderizarComparacaoMarcas() {
  const marca1 = MARCAS.find((m) => m.id === selectMarca1.value);
  const marca2 = MARCAS.find((m) => m.id === selectMarca2.value);

  resultadoMarcas.innerHTML =
    renderizarCardMarca(marca1, marca2) +
    renderizarCardMarca(marca2, marca1);
}

selectCarro1.addEventListener("change", renderizarComparacaoModelos);
selectCarro2.addEventListener("change", renderizarComparacaoModelos);

btnInverter.addEventListener("click", () => {
  const temp = selectCarro1.value;
  selectCarro1.value = selectCarro2.value;
  selectCarro2.value = temp;
  renderizarComparacaoModelos();
});

selectMarca1.addEventListener("change", renderizarComparacaoMarcas);
selectMarca2.addEventListener("change", renderizarComparacaoMarcas);

botoesAba.forEach((btn) => {
  btn.addEventListener("click", () => {
    botoesAba.forEach((b) => b.classList.remove("ativa"));
    secoes.forEach((s) => s.classList.remove("ativa"));

    btn.classList.add("ativa");
    document.getElementById(`secao-${btn.dataset.aba}`).classList.add("ativa");
  });
});

popularSelects();
renderizarComparacaoModelos();
renderizarComparacaoMarcas();