const secaoModelos = document.getElementById("secao-modelos");
const resultadoModelos = document.getElementById("resultado-modelos");
const btnInverter = document.getElementById("btn-inverter");
const btnCompartilhar = document.getElementById("btn-compartilhar");
const btnToggleSeletores = document.getElementById("btn-toggle-seletores");
const conteudoSeletores = document.getElementById("conteudo-seletores");
const blocoSeletores = document.getElementById("bloco-seletores");
const contadorModelos = document.getElementById("contador-modelos");

const barraSticky = document.getElementById("barra-sticky");
const stickyV1Nome = document.getElementById("sticky-v1-nome");
const stickyV1Preco = document.getElementById("sticky-v1-preco");
const stickyV2Nome = document.getElementById("sticky-v2-nome");
const stickyV2Preco = document.getElementById("sticky-v2-preco");
const btnStickyTopo = document.getElementById("btn-sticky-topo");

const botoesPropulsao = document.querySelectorAll(".prop-btn");
const botoesCategoria = document.querySelectorAll(".cat-btn");
const botoesAtalho = document.querySelectorAll(".atalho-btn");

const selectMarca1 = document.getElementById("select-marca-1");
const selectMarca2 = document.getElementById("select-marca-2");
const resultadoMarcas = document.getElementById("resultado-marcas");

const botoesAba = document.querySelectorAll(".aba-btn");
const secoes = document.querySelectorAll(".secao");

const lados = {
  1: {
    busca: document.getElementById("busca-carro-1"),
    sugestoes: document.getElementById("sugestoes-carro-1"),
    marca: document.getElementById("select-marca-carro-1"),
    modelo: document.getElementById("select-modelo-carro-1"),
    ano: document.getElementById("select-ano-carro-1"),
    spec: document.getElementById("select-spec-carro-1")
  },
  2: {
    busca: document.getElementById("busca-carro-2"),
    sugestoes: document.getElementById("sugestoes-carro-2"),
    marca: document.getElementById("select-marca-carro-2"),
    modelo: document.getElementById("select-modelo-carro-2"),
    ano: document.getElementById("select-ano-carro-2"),
    spec: document.getElementById("select-spec-carro-2")
  }
};

let propulsaoAtual = "Todos";
let categoriaAtual = "Todos";

const MODELOS_COMPOSTOS = [
  "Dolphin Mini", "Song Plus", "Song Pro", "Sealion 7", "Atto 2",
  "Ora 03", "Ora 5", "Haval H6", "Tank 300",
  "Corolla Cross", "Yaris Cross", "Yaris Sedan", "Onix Plus",
  "Tiggo 5X", "Tiggo 7", "Tiggo 8",
  "Q6 e-tron", "A6 Sportback e-tron", "A6 e-tron", "e-tron GT",
  "Macan 4", "Cayenne Electric", "Aion UT", "Aion V",
  "Mustang Mach-E", "Eclipse Cross", "Blazer EV", "Equinox EV",
  "Ioniq 5", "Omoda E5", "Omoda 5", "Omoda 7", "Jaecoo 5", "Jaecoo 7"
];

const CRITERIOS_MARCA = [
  { nome: "Manutenção", nota: "manutencaoNota", texto: "manutencaoTexto" },
  { nome: "Revenda", nota: "revendaNota", texto: "revendaTexto" },
  { nome: "Rede", nota: "redeNota", texto: "redeTexto" },
  { nome: "Pós-venda", nota: "posVendaNota", texto: "posVendaTexto" }
];

const ordenarTexto = (a, b) => a.localeCompare(b, "pt-BR");

function normalizarTexto(texto) {
  return String(texto || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

function formatarMoeda(valor) {
  return valor.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
    maximumFractionDigits: 0
  });
}

function extrairModeloEVersao(carro) {
  if (carro.modeloBase && carro.versao) {
    return { modeloBase: carro.modeloBase, versao: carro.versao };
  }

  const nome = carro.modelo.trim();
  const nomeLower = nome.toLowerCase();
  const composto = MODELOS_COMPOSTOS.find((prefixo) => {
    const prefixoLower = prefixo.toLowerCase();
    return nomeLower === prefixoLower || nomeLower.startsWith(`${prefixoLower} `);
  });

  if (composto) {
    const resto = nome.slice(composto.length).trim();
    return {
      modeloBase: composto,
      versao: resto || `Padrão (${carro.potencia} cv)`
    };
  }

  const partes = nome.split(" ");
  if (partes.length === 1) {
    return { modeloBase: partes[0], versao: `Padrão (${carro.potencia} cv)` };
  }

  return { modeloBase: partes[0], versao: partes.slice(1).join(" ") };
}

function criarItemCatalogo(carro, extras, modeloBase, versao) {
  const item = { ...carro, ...extras, modeloBase, versao };
  item._textoBusca = normalizarTexto(
    `${item.marca} ${item.modelo} ${item.modeloBase} ${item.versao} ${item.ano} ${item.propulsao} ${item.categoria}`
  );
  return item;
}

function montarCatalogoNormalizado() {
  const lista = [];

  CARROS.forEach((carro) => {
    const { modeloBase, versao } = extrairModeloEVersao(carro);

    if (carro.precosPorAno && typeof carro.precosPorAno === "object") {
      Object.entries(carro.precosPorAno).forEach(([anoStr, infoAno]) => {
        const ano = Number(anoStr);
        const ehObjeto = typeof infoAno === "object" && infoAno !== null;
        const preco = ehObjeto ? infoAno.preco : infoAno;
        const codigoFipe = (ehObjeto && infoAno.codigoFipe) || carro.codigoFipe || "";
        const mesReferencia = (ehObjeto && infoAno.mesReferencia) || carro.mesReferencia || "";
        const id = ano === carro.ano ? carro.id : `${carro.id}-${ano}`;

        lista.push(criarItemCatalogo(carro, { id, ano, preco, codigoFipe, mesReferencia }, modeloBase, versao));
      });
    } else {
      lista.push(criarItemCatalogo(carro, {}, modeloBase, versao));
    }
  });

  return lista;
}

const CATALOGO = montarCatalogoNormalizado();
const CATALOGO_MAP = new Map(CATALOGO.map((c) => [c.id, c]));
const MARCAS_MAP = new Map(MARCAS.map((m) => [m.id, m]));

function preencherSelect(selectEl, opcoes, valorPreferido) {
  selectEl.innerHTML = "";
  const preferido = String(valorPreferido ?? "");
  let existe = false;

  opcoes.forEach((opcao) => {
    const ehObjeto = typeof opcao === "object" && opcao !== null;
    const valor = String(ehObjeto ? opcao.value : opcao);
    const texto = ehObjeto ? opcao.label : valor;
    if (valor === preferido) existe = true;
    selectEl.add(new Option(texto, valor));
  });

  selectEl.value = existe ? preferido : (selectEl.options[0]?.value || "");
  return selectEl.value;
}

function selecionarPill(botoes, valor, dataKey) {
  botoes.forEach((btn) => {
    btn.classList.toggle("ativa", btn.dataset[dataKey] === valor);
  });
}

function formatarRotuloSpec(carro) {
  const eficiencia = carro.propulsao === "Elétrico"
    ? `${carro.autonomiaInmetro} km`
    : `${carro.consumoCidade} km/l`;
  return `${carro.versao} • ${carro.propulsao} • ${carro.potencia} cv (${eficiencia})`;
}

function obterCatalogoFiltrado() {
  const filtrados = CATALOGO.filter((c) => {
    const okProp = propulsaoAtual === "Todos" || c.propulsao === propulsaoAtual;
    const okCat = categoriaAtual === "Todos" || c.categoria === categoriaAtual;
    return okProp && okCat;
  });

  if (filtrados.length >= 2) {
    contadorModelos.textContent = `${filtrados.length} versões disponíveis`;
    return filtrados;
  }

  contadorModelos.textContent = `Exibindo catálogo completo (${CATALOGO.length})`;
  return CATALOGO;
}

function sincronizarLadoPorVeiculo(numeroLado, veiculoAlvo, listaBase = null) {
  const base = listaBase || obterCatalogoFiltrado();
  const ui = lados[numeroLado];

  const marcas = [...new Set(base.map((c) => c.marca))].sort(ordenarTexto);
  const marcaSel = preencherSelect(ui.marca, marcas, veiculoAlvo.marca);

  const daMarca = base.filter((c) => c.marca === marcaSel);
  const modelos = [...new Set(daMarca.map((c) => c.modeloBase))].sort(ordenarTexto);
  const modeloSel = preencherSelect(ui.modelo, modelos, veiculoAlvo.modeloBase);

  const doModelo = daMarca.filter((c) => c.modeloBase === modeloSel);
  const anos = [...new Set(doModelo.map((c) => c.ano))].sort((a, b) => b - a);
  const anoSel = Number(preencherSelect(ui.ano, anos, veiculoAlvo.ano));

  const specs = doModelo
    .filter((c) => c.ano === anoSel)
    .map((c) => ({ value: c.id, label: formatarRotuloSpec(c) }));
  preencherSelect(ui.spec, specs, veiculoAlvo.id);
}

function atualizarCascataLado(numeroLado, nivelAlterado) {
  const base = obterCatalogoFiltrado();
  const ui = lados[numeroLado];

  if (nivelAlterado === "marca") {
    const marca = ui.marca.value;
    sincronizarLadoPorVeiculo(numeroLado, base.find((c) => c.marca === marca) || base[0], base);
    return;
  }

  if (nivelAlterado === "modelo") {
    const marca = ui.marca.value;
    const modelo = ui.modelo.value;
    const anoAtual = Number(ui.ano.value);
    const candidatos = base.filter((c) => c.marca === marca && c.modeloBase === modelo);
    sincronizarLadoPorVeiculo(numeroLado, candidatos.find((c) => c.ano === anoAtual) || candidatos[0], base);
    return;
  }

  if (nivelAlterado === "ano") {
    const marca = ui.marca.value;
    const modelo = ui.modelo.value;
    const novoAno = Number(ui.ano.value);
    const carroAnterior = CATALOGO_MAP.get(ui.spec.value);
    const candidatos = base.filter((c) => c.marca === marca && c.modeloBase === modelo && c.ano === novoAno);
    const mesmaVersao = carroAnterior ? candidatos.find((c) => c.versao === carroAnterior.versao) : null;
    sincronizarLadoPorVeiculo(numeroLado, mesmaVersao || candidatos[0], base);
  }
}

function aplicarFiltrosGlobais() {
  const base = obterCatalogoFiltrado();
  const atual1 = CATALOGO_MAP.get(lados[1].spec.value);
  const atual2 = CATALOGO_MAP.get(lados[2].spec.value);

  const v1 = atual1 && base.some((c) => c.id === atual1.id) ? atual1 : base[0];
  sincronizarLadoPorVeiculo(1, v1, base);

  let v2 = atual2 && base.some((c) => c.id === atual2.id) ? atual2 : null;
  if (!v2 || v2.id === v1.id) {
    v2 = base.find((c) => c.id !== v1.id) || base[0];
  }
  sincronizarLadoPorVeiculo(2, v2, base);
}

function resetarPillsParaTodos() {
  propulsaoAtual = "Todos";
  categoriaAtual = "Todos";
  selecionarPill(botoesPropulsao, propulsaoAtual, "prop");
  selecionarPill(botoesCategoria, categoriaAtual, "cat");
  obterCatalogoFiltrado();
}

function configurarBuscaRapida(numeroLado) {
  const ui = lados[numeroLado];

  ui.busca.addEventListener("input", () => {
    const termo = normalizarTexto(ui.busca.value);
    if (termo.length < 2) {
      ui.sugestoes.classList.remove("aberta");
      ui.sugestoes.innerHTML = "";
      return;
    }

    const palavras = termo.split(/\s+/);
    const encontrados = CATALOGO.filter((c) =>
      palavras.every((p) => c._textoBusca.includes(p))
    ).slice(0, 8);

    if (!encontrados.length) {
      ui.sugestoes.innerHTML = `<div class="sugestao-item"><span class="sugestao-sub">Nenhum veículo encontrado.</span></div>`;
      ui.sugestoes.classList.add("aberta");
      return;
    }

    ui.sugestoes.innerHTML = encontrados
      .map(
        (c) => `
          <button type="button" class="sugestao-item" data-id="${c.id}">
            <div>
              <strong>${c.marca} ${c.modelo} (${c.ano})</strong>
              <span class="sugestao-sub">${c.propulsao} • ${c.categoria} • ${c.potencia} cv</span>
            </div>
            <span class="sugestao-preco">${formatarMoeda(c.preco)}</span>
          </button>
        `
      )
      .join("");
    ui.sugestoes.classList.add("aberta");
  });

  ui.sugestoes.addEventListener("click", (e) => {
    const btn = e.target.closest(".sugestao-item[data-id]");
    if (!btn) return;
    const escolhido = CATALOGO_MAP.get(btn.dataset.id);
    if (!escolhido) return;

    resetarPillsParaTodos();
    sincronizarLadoPorVeiculo(numeroLado, escolhido, CATALOGO);
    ui.busca.value = "";
    ui.sugestoes.classList.remove("aberta");
    renderizarComparacaoModelos();
  });
}

function obterMetricasEficiencia(carro) {
  if (carro.propulsao === "Elétrico") {
    return [
      { label: "Autonomia (Inmetro)", valor: `${carro.autonomiaInmetro} km`, num: carro.autonomiaInmetro },
      { label: "Capacidade da Bateria", valor: `${carro.bateriaKwh} kWh`, num: carro.bateriaKwh }
    ];
  }
  return [
    { label: "Consumo Cidade (Gas.)", valor: `${carro.consumoCidade} km/l`, num: carro.consumoCidade },
    { label: "Consumo Estrada (Gas.)", valor: `${carro.consumoEstrada} km/l`, num: carro.consumoEstrada }
  ];
}

function classePropulsao(propulsao) {
  if (propulsao === "Elétrico") return "eletrico";
  if (propulsao === "Híbrido") return "hibrido";
  return "combustao";
}

function calcularSelosVitoria(carro, rival) {
  const selos = [];
  if (carro.preco < rival.preco) selos.push("Mais barato");
  if (carro.potencia > rival.potencia) selos.push("Mais potente");
  if (carro.portaMalas > rival.portaMalas) selos.push("Maior porta-malas");

  const ev1 = carro.propulsao === "Elétrico";
  const ev2 = rival.propulsao === "Elétrico";
  if (ev1 === ev2) {
    const ef1 = obterMetricasEficiencia(carro)[0].num;
    const ef2 = obterMetricasEficiencia(rival)[0].num;
    if (ef1 > ef2) selos.push(ev1 ? "Maior autonomia" : "Mais econômico");
  }

  if (!selos.length) return "";
  return `<div class="selos-vitoria">${selos.map((s) => `<span class="selo-destaque">✓ ${s}</span>`).join("")}</div>`;
}

function renderizarTopoCard({
  badgesHtml,
  ladoClasse,
  rotuloLado,
  titulo,
  subtitulo = "",
  destaqueLabel,
  destaqueValor,
  destaqueMeta = "",
  venceuDestaque = false,
  selosHtml = ""
}) {
  return `
    <div class="comp-col-topo ${ladoClasse}">
      <div>
        <div class="card-topo-linha1">
          <div class="badges-linha">${badgesHtml}</div>
          <span class="tag-veiculo ${ladoClasse}">${rotuloLado}</span>
        </div>
        <h2 class="veiculo-titulo">${titulo}</h2>
        ${subtitulo ? `<div class="veiculo-subtitulo-ano">${subtitulo}</div>` : ""}
      </div>

      <div>
        <div class="preco-fipe-bloco ${venceuDestaque ? "vencedor" : ""}">
          <div>
            <span class="preco-fipe-label">${destaqueLabel}</span>
            <span class="preco-fipe-valor">${destaqueValor}</span>
          </div>
          ${destaqueMeta}
        </div>
        ${selosHtml}
      </div>
    </div>
  `;
}

function renderizarCelulaTabela(label, valor, ladoClasse, vence) {
  return `
    <td class="${ladoClasse} ${vence ? "vencedor" : ""}">
      <div class="spec-linha">
        <span class="spec-label">${label}</span>
        <span class="spec-valor">${valor}</span>
      </div>
    </td>
  `;
}

function renderizarLinhaComparada(item1, item2, comparar = true) {
  const vence1 = Boolean(comparar && item1.num > item2.num);
  const vence2 = Boolean(comparar && item2.num > item1.num);
  return `
    <tr>
      ${renderizarCelulaTabela(item1.label, item1.valor, "v1", vence1)}
      ${renderizarCelulaTabela(item2.label, item2.valor, "v2", vence2)}
    </tr>
  `;
}

function renderizarColunaAnalise({ titulo, positivos, negativos, ladoClasse, rotuloPos, rotuloNeg }) {
  const listaPos = positivos.map((item) => `<li>+ ${item}</li>`).join("");
  const listaNeg = negativos.map((item) => `<li>- ${item}</li>`).join("");

  return `
    <div class="comp-col-analise ${ladoClasse}">
      <div class="analise-subtitulo-veiculo">${titulo}</div>
      <div class="bloco-pontos positivos">
        <h3>${rotuloPos}</h3>
        <ul class="lista-pontos">${listaPos}</ul>
      </div>
      <div class="bloco-pontos negativos">
        <h3>${rotuloNeg}</h3>
        <ul class="lista-pontos">${listaNeg}</ul>
      </div>
    </div>
  `;
}

function renderizarCardComparacao({ id = "", topo1, topo2, tituloTabela, linhasTabela, tituloAnalise, analise1, analise2 }) {
  const idAttr = id ? ` id="${id}"` : "";
  return `
    <div class="card-comparacao-unificado"${idAttr}>
      <div class="comp-cabecalho-duplo">${topo1}${topo2}</div>
      <div class="comp-faixa-secao">${tituloTabela}</div>
      <table class="tabela-comparacao"><tbody>${linhasTabela}</tbody></table>
      <div class="comp-faixa-secao">${tituloAnalise}</div>
      <div class="comp-analise-dupla">${analise1}${analise2}</div>
    </div>
  `;
}

function renderizarLinhasTabelaModelos(c1, c2) {
  const ev1 = c1.propulsao === "Elétrico";
  const ev2 = c2.propulsao === "Elétrico";
  const ef1 = obterMetricasEficiencia(c1);
  const ef2 = obterMetricasEficiencia(c2);

  let linhas =
    renderizarLinhaComparada(
      { label: "Motorização", valor: c1.motor },
      { label: "Motorização", valor: c2.motor },
      false
    ) +
    renderizarLinhaComparada(
      { label: "Potência", valor: `${c1.potencia} cv`, num: c1.potencia },
      { label: "Potência", valor: `${c2.potencia} cv`, num: c2.potencia }
    ) +
    renderizarLinhaComparada(
      { label: "Câmbio", valor: c1.cambio },
      { label: "Câmbio", valor: c2.cambio },
      false
    ) +
    renderizarLinhaComparada(ef1[0], ef2[0], ev1 === ev2) +
    renderizarLinhaComparada(ef1[1], ef2[1], ev1 === ev2);

  if (c1.autonomiaEletrica || c2.autonomiaEletrica) {
    const formatarModoEl = (c, ehEl) =>
      c.autonomiaEletrica ? `${c.autonomiaEletrica} km` : (ehEl ? "100% Elétrico" : "Não possui");

    linhas += renderizarLinhaComparada(
      { label: "Autonomia Modo Elétrico", valor: formatarModoEl(c1, ev1), num: c1.autonomiaEletrica || 0 },
      { label: "Autonomia Modo Elétrico", valor: formatarModoEl(c2, ev2), num: c2.autonomiaEletrica || 0 },
      Boolean(c1.autonomiaEletrica && c2.autonomiaEletrica)
    );
  }

  linhas += renderizarLinhaComparada(
    { label: "Porta-malas / Caçamba", valor: `${c1.portaMalas} litros`, num: c1.portaMalas },
    { label: "Porta-malas / Caçamba", valor: `${c2.portaMalas} litros`, num: c2.portaMalas }
  );

  return linhas;
}

function definirVisibilidadeSticky(mostrar) {
  barraSticky.classList.toggle("visivel", mostrar);
  barraSticky.setAttribute("aria-hidden", String(!mostrar));
}

const observadorSticky = "IntersectionObserver" in window
  ? new IntersectionObserver(
      ([entry]) => {
        const secaoAtiva = secaoModelos.classList.contains("ativa");
        const passouTopo = !entry.isIntersecting && entry.boundingClientRect.bottom < 0;
        definirVisibilidadeSticky(secaoAtiva && passouTopo);
      },
      { threshold: 0 }
    )
  : null;

function observarCabecalhoPlacar() {
  if (!observadorSticky) return;
  observadorSticky.disconnect();
  const cabecalho = resultadoModelos.querySelector(".comp-cabecalho-duplo");
  if (cabecalho) observadorSticky.observe(cabecalho);
}

function atualizarSeoEUrl(c1, c2) {
  const url = new URL(window.location);
  url.searchParams.set("c1", c1.id);
  url.searchParams.set("c2", c2.id);
  window.history.replaceState({}, "", url);

  document.title = `${c1.marca} ${c1.modelo} (${c1.ano}) vs ${c2.marca} ${c2.modelo} (${c2.ano}) | AutoCompara`;

  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) {
    metaDesc.setAttribute(
      "content",
      `Compare ${c1.marca} ${c1.modelo} ${c1.ano} e ${c2.marca} ${c2.modelo} ${c2.ano}: preço Tabela FIPE, autonomia/consumo, potência e pontos positivos e negativos.`
    );
  }

  stickyV1Nome.textContent = `${c1.marca} ${c1.modelo} (${c1.ano})`;
  stickyV1Preco.textContent = formatarMoeda(c1.preco);
  stickyV2Nome.textContent = `${c2.marca} ${c2.modelo} (${c2.ano})`;
  stickyV2Preco.textContent = formatarMoeda(c2.preco);
}

function renderizarComparacaoModelos() {
  const c1 = CATALOGO_MAP.get(lados[1].spec.value) || CATALOGO[0];
  const c2 = CATALOGO_MAP.get(lados[2].spec.value) || CATALOGO[1] || CATALOGO[0];

  const montarTopo = (carro, rival, ladoClasse, rotuloLado) =>
    renderizarTopoCard({
      badgesHtml: `
        <span class="badge-marca">${carro.marca}</span>
        <span class="badge-prop ${classePropulsao(carro.propulsao)}">${carro.propulsao}</span>
        <span class="badge-cat">${carro.categoria}</span>
      `,
      ladoClasse,
      rotuloLado,
      titulo: carro.modelo,
      subtitulo: `Ano ${carro.ano}`,
      destaqueLabel: "Preço Tabela FIPE",
      destaqueValor: formatarMoeda(carro.preco),
      destaqueMeta: carro.codigoFipe ? `<div class="meta-fipe">FIPE ${carro.codigoFipe} • Ref. ${carro.mesReferencia}</div>` : "",
      venceuDestaque: carro.preco < rival.preco,
      selosHtml: calcularSelosVitoria(carro, rival)
    });

  const montarAnalise = (carro, ladoClasse) =>
    renderizarColunaAnalise({
      titulo: `${carro.marca} ${carro.modelo} (${carro.ano})`,
      positivos: carro.positivos,
      negativos: carro.negativos,
      ladoClasse,
      rotuloPos: "Pontos Positivos",
      rotuloNeg: "Pontos Negativos / Atenção"
    });

  resultadoModelos.innerHTML = renderizarCardComparacao({
    id: "bloco-placar",
    topo1: montarTopo(c1, c2, "v1", "Veículo 1"),
    topo2: montarTopo(c2, c1, "v2", "Veículo 2"),
    tituloTabela: "Ficha Técnica",
    linhasTabela: renderizarLinhasTabelaModelos(c1, c2),
    tituloAnalise: "Pontos Positivos e Atenção",
    analise1: montarAnalise(c1, "v1"),
    analise2: montarAnalise(c2, "v2")
  });

  atualizarSeoEUrl(c1, c2);
  observarCabecalhoPlacar();
}

function calcularMediaMarca(marca) {
  const soma = CRITERIOS_MARCA.reduce((acc, c) => acc + marca[c.nota], 0);
  return (soma / CRITERIOS_MARCA.length).toFixed(1);
}

function renderizarComparacaoMarcas() {
  const m1 = MARCAS_MAP.get(selectMarca1.value) || MARCAS[0];
  const m2 = MARCAS_MAP.get(selectMarca2.value) || MARCAS[1] || MARCAS[0];
  const media1 = calcularMediaMarca(m1);
  const media2 = calcularMediaMarca(m2);

  const montarTopo = (marca, media, rivalMedia, ladoClasse, rotuloLado) =>
    renderizarTopoCard({
      badgesHtml: `<span class="badge-marca">${marca.pais}</span>`,
      ladoClasse,
      rotuloLado,
      titulo: marca.nome,
      destaqueLabel: "Média Geral AutoCompara",
      destaqueValor: `${media} / 10`,
      venceuDestaque: Number(media) > Number(rivalMedia)
    });

  const linhas = CRITERIOS_MARCA.map((c) =>
    renderizarLinhaComparada(
      { label: `${c.nome} (${m1[c.nota]}/10)`, valor: m1[c.texto], num: m1[c.nota] },
      { label: `${c.nome} (${m2[c.nota]}/10)`, valor: m2[c.texto], num: m2[c.nota] }
    )
  ).join("");

  const montarAnalise = (marca, ladoClasse) =>
    renderizarColunaAnalise({
      titulo: marca.nome,
      positivos: marca.positivos,
      negativos: marca.negativos,
      ladoClasse,
      rotuloPos: "Pontos Fortes da Marca",
      rotuloNeg: "Pontos Fracos da Marca"
    });

  resultadoMarcas.innerHTML = renderizarCardComparacao({
    topo1: montarTopo(m1, media1, media2, "v1", "Montadora 1"),
    topo2: montarTopo(m2, media2, media1, "v2", "Montadora 2"),
    tituloTabela: "Avaliação de Mercado",
    linhasTabela: linhas,
    tituloAnalise: "Pontos Fortes e Fracos",
    analise1: montarAnalise(m1, "v1"),
    analise2: montarAnalise(m2, "v2")
  });
}

function definirSeletoresAbertos(abertos) {
  conteudoSeletores.classList.toggle("recolhido", !abertos);
  btnToggleSeletores.setAttribute("aria-expanded", String(abertos));
  btnToggleSeletores.textContent = abertos ? "Recolher seletores ▲" : "Alterar veículos ▼";
}

function iniciarDados() {
  const opcoesMarcas = MARCAS.map((m) => ({ value: m.id, label: m.nome }));
  preencherSelect(selectMarca1, opcoesMarcas, MARCAS[0]?.id);
  preencherSelect(selectMarca2, opcoesMarcas, MARCAS[1]?.id || MARCAS[0]?.id);

  const params = new URLSearchParams(window.location.search);
  const base = obterCatalogoFiltrado();
  const c1 = CATALOGO_MAP.get(params.get("c1")) || base[0];
  const c2Param = CATALOGO_MAP.get(params.get("c2"));
  const c2 = c2Param && c2Param.id !== c1.id ? c2Param : (base[1] || base[0]);

  sincronizarLadoPorVeiculo(1, c1, base);
  sincronizarLadoPorVeiculo(2, c2, base);
}

[1, 2].forEach((lado) => {
  ["marca", "modelo", "ano"].forEach((nivel) => {
    lados[lado][nivel].addEventListener("change", () => {
      atualizarCascataLado(lado, nivel);
      renderizarComparacaoModelos();
    });
  });

  lados[lado].spec.addEventListener("change", renderizarComparacaoModelos);
  configurarBuscaRapida(lado);
});

document.addEventListener("click", (e) => {
  [1, 2].forEach((lado) => {
    const ui = lados[lado];
    if (!ui.busca.contains(e.target) && !ui.sugestoes.contains(e.target)) {
      ui.sugestoes.classList.remove("aberta");
    }
  });
});

btnInverter.addEventListener("click", () => {
  const c1 = CATALOGO_MAP.get(lados[1].spec.value);
  const c2 = CATALOGO_MAP.get(lados[2].spec.value);
  const base = obterCatalogoFiltrado();
  sincronizarLadoPorVeiculo(1, c2, base);
  sincronizarLadoPorVeiculo(2, c1, base);
  renderizarComparacaoModelos();
});

btnCompartilhar.addEventListener("click", () => {
  navigator.clipboard.writeText(window.location.href).then(() => {
    const original = btnCompartilhar.textContent;
    btnCompartilhar.textContent = "Link copiado!";
    setTimeout(() => {
      btnCompartilhar.textContent = original;
    }, 2000);
  });
});

btnToggleSeletores.addEventListener("click", () => {
  definirSeletoresAbertos(conteudoSeletores.classList.contains("recolhido"));
});

btnStickyTopo.addEventListener("click", () => {
  definirSeletoresAbertos(true);
  blocoSeletores.scrollIntoView({ behavior: "smooth", block: "start" });
});

botoesPropulsao.forEach((btn) => {
  btn.addEventListener("click", () => {
    propulsaoAtual = btn.dataset.prop;
    selecionarPill(botoesPropulsao, propulsaoAtual, "prop");
    aplicarFiltrosGlobais();
    renderizarComparacaoModelos();
  });
});

botoesCategoria.forEach((btn) => {
  btn.addEventListener("click", () => {
    categoriaAtual = btn.dataset.cat;
    selecionarPill(botoesCategoria, categoriaAtual, "cat");
    aplicarFiltrosGlobais();
    renderizarComparacaoModelos();
  });
});

botoesAtalho.forEach((btn) => {
  btn.addEventListener("click", () => {
    resetarPillsParaTodos();
    sincronizarLadoPorVeiculo(1, CATALOGO_MAP.get(btn.dataset.c1) || CATALOGO[0], CATALOGO);
    sincronizarLadoPorVeiculo(2, CATALOGO_MAP.get(btn.dataset.c2) || CATALOGO[1] || CATALOGO[0], CATALOGO);
    renderizarComparacaoModelos();
  });
});

selectMarca1.addEventListener("change", renderizarComparacaoMarcas);
selectMarca2.addEventListener("change", renderizarComparacaoMarcas);

botoesAba.forEach((btn) => {
  btn.addEventListener("click", () => {
    const aba = btn.dataset.aba;
    botoesAba.forEach((b) => b.classList.toggle("ativa", b === btn));
    secoes.forEach((s) => s.classList.toggle("ativa", s.id === `secao-${aba}`));

    if (aba === "modelos") {
      observarCabecalhoPlacar();
    } else {
      definirVisibilidadeSticky(false);
    }
  });
});

iniciarDados();
renderizarComparacaoModelos();
renderizarComparacaoMarcas();