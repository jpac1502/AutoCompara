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
  "Dolphin Mini",
  "Song Plus",
  "Song Pro",
  "Sealion 7",
  "Atto 2",
  "Ora 03",
  "Ora 5",
  "Haval H6",
  "Tank 300",
  "Corolla Cross",
  "Yaris Cross",
  "Yaris Sedan",
  "Onix Plus",
  "Tiggo 5X",
  "Tiggo 7",
  "Tiggo 8",
  "Q6 e-tron",
  "A6 Sportback e-tron",
  "A6 e-tron",
  "e-tron GT",
  "Macan 4",
  "Cayenne Electric",
  "Aion UT",
  "Aion V",
  "Mustang Mach-E",
  "Eclipse Cross",
  "Blazer EV",
  "Equinox EV",
  "Ioniq 5",
  "Omoda E5",
  "Omoda 5",
  "Omoda 7",
  "Jaecoo 5",
  "Jaecoo 7"
];

function normalizarTexto(texto) {
  return String(texto || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

function formatarMoeda(valor) {
  return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 });
}

function extrairModeloEVersao(carro) {
  if (carro.modeloBase && carro.versao) {
    return { modeloBase: carro.modeloBase, versao: carro.versao };
  }

  const nome = carro.modelo.trim();
  const composto = MODELOS_COMPOSTOS.find(
    (prefixo) => nome.toLowerCase() === prefixo.toLowerCase() || nome.toLowerCase().startsWith(prefixo.toLowerCase() + " ")
  );

  if (composto) {
    const resto = nome.slice(composto.length).trim();
    return {
      modeloBase: composto,
      versao: resto || `Padrão (${carro.potencia} cv)`
    };
  }

  const partes = nome.split(" ");
  if (partes.length === 1) {
    return {
      modeloBase: partes[0],
      versao: `Padrão (${carro.potencia} cv)`
    };
  }

  return {
    modeloBase: partes[0],
    versao: partes.slice(1).join(" ")
  };
}

function montarCatalogoNormalizado() {
  const lista = [];

  CARROS.forEach((carro) => {
    const { modeloBase, versao } = extrairModeloEVersao(carro);

    if (carro.precosPorAno && typeof carro.precosPorAno === "object") {
      Object.entries(carro.precosPorAno).forEach(([anoStr, infoAno]) => {
        const anoNum = Number(anoStr);
        const preco = typeof infoAno === "number" ? infoAno : infoAno.preco;
        const codigoFipe = typeof infoAno === "object" ? (infoAno.codigoFipe || carro.codigoFipe || "") : (carro.codigoFipe || "");
        const mesReferencia = typeof infoAno === "object" ? (infoAno.mesReferencia || carro.mesReferencia || "") : (carro.mesReferencia || "");
        const idAno = anoNum === carro.ano ? carro.id : `${carro.id}-${anoNum}`;

        lista.push({
          ...carro,
          id: idAno,
          ano: anoNum,
          preco,
          codigoFipe,
          mesReferencia,
          modeloBase,
          versao
        });
      });
    } else {
      lista.push({
        ...carro,
        modeloBase,
        versao
      });
    }
  });

  return lista;
}

const CATALOGO = montarCatalogoNormalizado();

function formatarRotuloSpec(carro) {
  const detalheEficiencia = carro.propulsao === "Elétrico"
    ? `${carro.autonomiaInmetro} km`
    : `${carro.consumoCidade} km/l`;
  return `${carro.versao} • ${carro.propulsao} • ${carro.potencia} cv (${detalheEficiencia})`;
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

  const marcasDisponiveis = [...new Set(base.map((c) => c.marca))].sort((a, b) => a.localeCompare(b, "pt-BR"));
  ui.marca.innerHTML = "";
  marcasDisponiveis.forEach((m) => ui.marca.add(new Option(m, m)));

  const marcaSelecionada = marcasDisponiveis.includes(veiculoAlvo.marca)
    ? veiculoAlvo.marca
    : marcasDisponiveis[0];
  ui.marca.value = marcaSelecionada;

  const modelosDaMarca = [...new Set(
    base.filter((c) => c.marca === marcaSelecionada).map((c) => c.modeloBase)
  )].sort((a, b) => a.localeCompare(b, "pt-BR"));
  ui.modelo.innerHTML = "";
  modelosDaMarca.forEach((mod) => ui.modelo.add(new Option(mod, mod)));

  const modeloSelecionado = modelosDaMarca.includes(veiculoAlvo.modeloBase)
    ? veiculoAlvo.modeloBase
    : modelosDaMarca[0];
  ui.modelo.value = modeloSelecionado;

  const anosDoModelo = [...new Set(
    base
      .filter((c) => c.marca === marcaSelecionada && c.modeloBase === modeloSelecionado)
      .map((c) => c.ano)
  )].sort((a, b) => b - a);
  ui.ano.innerHTML = "";
  anosDoModelo.forEach((ano) => ui.ano.add(new Option(String(ano), String(ano))));

  const anoSelecionado = anosDoModelo.includes(veiculoAlvo.ano)
    ? veiculoAlvo.ano
    : anosDoModelo[0];
  ui.ano.value = String(anoSelecionado);

  const specsDoAno = base.filter(
    (c) =>
      c.marca === marcaSelecionada &&
      c.modeloBase === modeloSelecionado &&
      c.ano === anoSelecionado
  );
  ui.spec.innerHTML = "";
  specsDoAno.forEach((carro) => ui.spec.add(new Option(formatarRotuloSpec(carro), carro.id)));

  const idSelecionado = specsDoAno.some((c) => c.id === veiculoAlvo.id)
    ? veiculoAlvo.id
    : specsDoAno[0].id;
  ui.spec.value = idSelecionado;
}

function atualizarCascataLado(numeroLado, nivelAlterado) {
  const base = obterCatalogoFiltrado();
  const ui = lados[numeroLado];

  if (nivelAlterado === "marca") {
    const marca = ui.marca.value;
    const primeiroDaMarca = base.find((c) => c.marca === marca) || base[0];
    sincronizarLadoPorVeiculo(numeroLado, primeiroDaMarca, base);
    return;
  }

  if (nivelAlterado === "modelo") {
    const marca = ui.marca.value;
    const modelo = ui.modelo.value;
    const anoAtual = Number(ui.ano.value);
    const candidatos = base.filter((c) => c.marca === marca && c.modeloBase === modelo);
    const escolhido = candidatos.find((c) => c.ano === anoAtual) || candidatos[0];
    sincronizarLadoPorVeiculo(numeroLado, escolhido, base);
    return;
  }

  if (nivelAlterado === "ano") {
    const marca = ui.marca.value;
    const modelo = ui.modelo.value;
    const novoAno = Number(ui.ano.value);
    const carroAnterior = CATALOGO.find((c) => c.id === ui.spec.value);
    const candidatos = base.filter(
      (c) => c.marca === marca && c.modeloBase === modelo && c.ano === novoAno
    );
    const mesmaVersao = carroAnterior
      ? candidatos.find((c) => c.versao === carroAnterior.versao)
      : null;
    sincronizarLadoPorVeiculo(numeroLado, mesmaVersao || candidatos[0], base);
  }
}

function aplicarFiltrosGlobais() {
  const base = obterCatalogoFiltrado();
  const atual1 = CATALOGO.find((c) => c.id === lados[1].spec.value);
  const atual2 = CATALOGO.find((c) => c.id === lados[2].spec.value);

  const v1 = base.some((c) => c.id === atual1?.id) ? atual1 : base[0];
  sincronizarLadoPorVeiculo(1, v1, base);

  let v2 = base.some((c) => c.id === atual2?.id) ? atual2 : null;
  if (!v2 || v2.id === v1.id) {
    v2 = base.find((c) => c.id !== v1.id) || base[0];
  }
  sincronizarLadoPorVeiculo(2, v2, base);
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
    const encontrados = CATALOGO.filter((c) => {
      const alvo = normalizarTexto(`${c.marca} ${c.modelo} ${c.ano} ${c.propulsao} ${c.categoria}`);
      return palavras.every((p) => alvo.includes(p));
    }).slice(0, 8);

    if (encontrados.length === 0) {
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

    ui.sugestoes.querySelectorAll(".sugestao-item[data-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const escolhido = CATALOGO.find((c) => c.id === btn.dataset.id);
        if (!escolhido) return;

        resetarPillsParaTodos();
        sincronizarLadoPorVeiculo(numeroLado, escolhido, CATALOGO);
        ui.busca.value = "";
        ui.sugestoes.classList.remove("aberta");
        renderizarComparacaoModelos();
      });
    });
  });

  document.addEventListener("click", (e) => {
    if (!ui.busca.contains(e.target) && !ui.sugestoes.contains(e.target)) {
      ui.sugestoes.classList.remove("aberta");
    }
  });
}

function resetarPillsParaTodos() {
  botoesPropulsao.forEach((b) => b.classList.remove("ativa"));
  botoesPropulsao[0].classList.add("ativa");
  propulsaoAtual = "Todos";

  botoesCategoria.forEach((b) => b.classList.remove("ativa"));
  botoesCategoria[0].classList.add("ativa");
  categoriaAtual = "Todos";
  obterCatalogoFiltrado();
}

function iniciarDados() {
  MARCAS.forEach((marca) => {
    selectMarca1.add(new Option(marca.nome, marca.id));
    selectMarca2.add(new Option(marca.nome, marca.id));
  });

  const params = new URLSearchParams(window.location.search);
  const c1 = params.get("c1");
  const c2 = params.get("c2");

  const base = obterCatalogoFiltrado();
  const carro1 = CATALOGO.find((c) => c.id === c1) || base[0];
  const carro2 = CATALOGO.find((c) => c.id === c2 && c.id !== carro1.id) || base[1] || base[0];

  sincronizarLadoPorVeiculo(1, carro1, base);
  sincronizarLadoPorVeiculo(2, carro2, base);

  selectMarca1.value = MARCAS[0].id;
  selectMarca2.value = MARCAS[1].id;
}

function atualizarSeoEUrl(carro1, carro2) {
  const url = new URL(window.location);
  url.searchParams.set("c1", carro1.id);
  url.searchParams.set("c2", carro2.id);
  window.history.replaceState({}, "", url);

  document.title = `${carro1.marca} ${carro1.modelo} (${carro1.ano}) vs ${carro2.marca} ${carro2.modelo} (${carro2.ano}) | AutoCompara`;

  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) {
    metaDesc.setAttribute(
      "content",
      `Compare ${carro1.marca} ${carro1.modelo} ${carro1.ano} e ${carro2.marca} ${carro2.modelo} ${carro2.ano}: preço Tabela FIPE, autonomia/consumo, potência e pontos positivos e negativos.`
    );
  }

  stickyV1Nome.textContent = `${carro1.marca} ${carro1.modelo} (${carro1.ano})`;
  stickyV1Preco.textContent = formatarMoeda(carro1.preco);
  stickyV2Nome.textContent = `${carro2.marca} ${carro2.modelo} (${carro2.ano})`;
  stickyV2Preco.textContent = formatarMoeda(carro2.preco);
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

  if (carro.propulsao === "Elétrico" && rival.propulsao === "Elétrico") {
    if (carro.autonomiaInmetro > rival.autonomiaInmetro) selos.push("Maior autonomia");
  } else if (carro.propulsao !== "Elétrico" && rival.propulsao !== "Elétrico") {
    if (carro.consumoCidade > rival.consumoCidade) selos.push("Mais econômico");
  }

  return selos.map((s) => `<span class="selo-destaque">✓ ${s}</span>`).join("");
}

function renderizarCardPlacar(carro, rival, ladoClasse) {
  const ganhouPreco = carro.preco < rival.preco ? "vencedor" : "";
  const infoFipe = carro.codigoFipe
    ? `<div class="meta-fipe">FIPE ${carro.codigoFipe} • Ref. ${carro.mesReferencia}</div>`
    : "";

  return `
    <article class="card-placar ${ladoClasse}">
      <div>
        <div class="badges-linha">
          <span class="badge-marca">${carro.marca}</span>
          <span class="badge-prop ${classePropulsao(carro.propulsao)}">${carro.propulsao}</span>
          <span class="badge-cat">${carro.categoria}</span>
        </div>
        <h2 class="placar-titulo">${carro.modelo}</h2>
        <span class="placar-ano">Ano ${carro.ano}</span>
      </div>

      <div>
        <div class="placar-preco-box ${ganhouPreco}">
          <span class="placar-preco-label">Preço Tabela FIPE</span>
          <span class="placar-preco-valor">${formatarMoeda(carro.preco)}</span>
          ${infoFipe}
        </div>
        <div class="selos-vitoria">${calcularSelosVitoria(carro, rival)}</div>
      </div>
    </article>
  `;
}

function renderizarLinhaMatriz(label, texto1, texto2, opcoes = {}) {
  const {
    vence1 = false,
    vence2 = false,
    barra1 = null,
    barra2 = null
  } = opcoes;

  const htmlBarra1 = barra1 !== null
    ? `<div class="barra-progresso-trilha"><div class="barra-progresso-preenchimento" style="width:${Math.max(10, Math.min(100, barra1))}%"></div></div>`
    : "";

  const htmlBarra2 = barra2 !== null
    ? `<div class="barra-progresso-trilha"><div class="barra-progresso-preenchimento" style="width:${Math.max(10, Math.min(100, barra2))}%"></div></div>`
    : "";

  return `
    <div class="matriz-linha">
      <div class="matriz-label">${label}</div>
      <div class="matriz-celula v1 ${vence1 ? "vencedor" : ""}">
        <span class="matriz-valor">${texto1}</span>
        ${htmlBarra1}
      </div>
      <div class="matriz-celula v2 ${vence2 ? "vencedor" : ""}">
        <span class="matriz-valor">${texto2}</span>
        ${htmlBarra2}
      </div>
    </div>
  `;
}

function renderizarMatrizTecnica(c1, c2) {
  const maxPreco = Math.max(c1.preco, c2.preco) || 1;
  const maxPotencia = Math.max(c1.potencia, c2.potencia) || 1;
  const maxMala = Math.max(c1.portaMalas, c2.portaMalas) || 1;

  const ehEv1 = c1.propulsao === "Elétrico";
  const ehEv2 = c2.propulsao === "Elétrico";
  const ambosEv = ehEv1 && ehEv2;
  const ambosCombOuHib = !ehEv1 && !ehEv2;

  const labelEficiencia1 = ambosEv
    ? "Autonomia (Inmetro)"
    : ambosCombOuHib
      ? "Consumo Cidade (Gas.)"
      : "Autonomia / Consumo Cidade";

  const valEf1 = ehEv1 ? `${c1.autonomiaInmetro} km` : `${c1.consumoCidade} km/l`;
  const valEf2 = ehEv2 ? `${c2.autonomiaInmetro} km` : `${c2.consumoCidade} km/l`;

  let venceEf1 = false;
  let venceEf2 = false;
  let barraEf1 = null;
  let barraEf2 = null;

  if (ambosEv) {
    const maxAut = Math.max(c1.autonomiaInmetro, c2.autonomiaInmetro) || 1;
    venceEf1 = c1.autonomiaInmetro > c2.autonomiaInmetro;
    venceEf2 = c2.autonomiaInmetro > c1.autonomiaInmetro;
    barraEf1 = (c1.autonomiaInmetro / maxAut) * 100;
    barraEf2 = (c2.autonomiaInmetro / maxAut) * 100;
  } else if (ambosCombOuHib) {
    const maxCid = Math.max(c1.consumoCidade, c2.consumoCidade) || 1;
    venceEf1 = c1.consumoCidade > c2.consumoCidade;
    venceEf2 = c2.consumoCidade > c1.consumoCidade;
    barraEf1 = (c1.consumoCidade / maxCid) * 100;
    barraEf2 = (c2.consumoCidade / maxCid) * 100;
  }

  const labelEficiencia2 = ambosEv
    ? "Capacidade da Bateria"
    : ambosCombOuHib
      ? "Consumo Estrada (Gas.)"
      : "Bateria / Consumo Estrada";

  const valSec1 = ehEv1 ? `${c1.bateriaKwh} kWh` : `${c1.consumoEstrada} km/l`;
  const valSec2 = ehEv2 ? `${c2.bateriaKwh} kWh` : `${c2.consumoEstrada} km/l`;

  let venceSec1 = false;
  let venceSec2 = false;
  let barraSec1 = null;
  let barraSec2 = null;

  if (ambosEv) {
    const maxBat = Math.max(c1.bateriaKwh, c2.bateriaKwh) || 1;
    venceSec1 = c1.bateriaKwh > c2.bateriaKwh;
    venceSec2 = c2.bateriaKwh > c1.bateriaKwh;
    barraSec1 = (c1.bateriaKwh / maxBat) * 100;
    barraSec2 = (c2.bateriaKwh / maxBat) * 100;
  } else if (ambosCombOuHib) {
    const maxEst = Math.max(c1.consumoEstrada, c2.consumoEstrada) || 1;
    venceSec1 = c1.consumoEstrada > c2.consumoEstrada;
    venceSec2 = c2.consumoEstrada > c1.consumoEstrada;
    barraSec1 = (c1.consumoEstrada / maxEst) * 100;
    barraSec2 = (c2.consumoEstrada / maxEst) * 100;
  }

  let linhaPhev = "";
  if (c1.autonomiaEletrica || c2.autonomiaEletrica) {
    const txtPhev1 = c1.autonomiaEletrica
      ? `${c1.autonomiaEletrica} km`
      : ehEv1 ? "100% Elétrico" : "Não possui";
    const txtPhev2 = c2.autonomiaEletrica
      ? `${c2.autonomiaEletrica} km`
      : ehEv2 ? "100% Elétrico" : "Não possui";

    linhaPhev = renderizarLinhaMatriz(
      "Autonomia Modo Elétrico",
      txtPhev1,
      txtPhev2,
      {
        vence1: Boolean(c1.autonomiaEletrica && c2.autonomiaEletrica && c1.autonomiaEletrica > c2.autonomiaEletrica),
        vence2: Boolean(c1.autonomiaEletrica && c2.autonomiaEletrica && c2.autonomiaEletrica > c1.autonomiaEletrica)
      }
    );
  }

  return `
    <div class="bloco">
      <div class="bloco-cabecalho">
        <div>
          <span class="bloco-eyebrow">Ficha Técnica</span>
          <h3 class="bloco-titulo">Comparativo Direto de Especificações</h3>
        </div>
      </div>
      <div class="matriz-corpo">
        ${renderizarLinhaMatriz(
          "Preço Tabela FIPE",
          formatarMoeda(c1.preco),
          formatarMoeda(c2.preco),
          {
            vence1: c1.preco < c2.preco,
            vence2: c2.preco < c1.preco,
            barra1: (c1.preco / maxPreco) * 100,
            barra2: (c2.preco / maxPreco) * 100
          }
        )}
        ${renderizarLinhaMatriz("Motorização", c1.motor, c2.motor)}
        ${renderizarLinhaMatriz(
          "Potência Combinada",
          `${c1.potencia} cv`,
          `${c2.potencia} cv`,
          {
            vence1: c1.potencia > c2.potencia,
            vence2: c2.potencia > c1.potencia,
            barra1: (c1.potencia / maxPotencia) * 100,
            barra2: (c2.potencia / maxPotencia) * 100
          }
        )}
        ${renderizarLinhaMatriz("Transmissão", c1.cambio, c2.cambio)}
        ${renderizarLinhaMatriz(labelEficiencia1, valEf1, valEf2, {
          vence1: venceEf1,
          vence2: venceEf2,
          barra1: barraEf1,
          barra2: barraEf2
        })}
        ${renderizarLinhaMatriz(labelEficiencia2, valSec1, valSec2, {
          vence1: venceSec1,
          vence2: venceSec2,
          barra1: barraSec1,
          barra2: barraSec2
        })}
        ${linhaPhev}
        ${renderizarLinhaMatriz(
          "Porta-malas / Caçamba",
          `${c1.portaMalas} litros`,
          `${c2.portaMalas} litros`,
          {
            vence1: c1.portaMalas > c2.portaMalas,
            vence2: c2.portaMalas > c1.portaMalas,
            barra1: (c1.portaMalas / maxMala) * 100,
            barra2: (c2.portaMalas / maxMala) * 100
          }
        )}
      </div>
    </div>
  `;
}

function renderizarCardAnalise(carro, ladoClasse, rotuloLado) {
  const listaPositivos = carro.positivos.map((item) => `<li>+ ${item}</li>`).join("");
  const listaNegativos = carro.negativos.map((item) => `<li>- ${item}</li>`).join("");

  return `
    <article class="card-analise">
      <div class="analise-topo">
        <h3>${carro.marca} ${carro.modelo} (${carro.ano})</h3>
        <span class="tag-veiculo ${ladoClasse}">${rotuloLado}</span>
      </div>
      <div class="analise-corpo">
        <div class="subbloco-pontos positivos">
          <h4>Pontos Positivos</h4>
          <ul class="lista-pontos">${listaPositivos}</ul>
        </div>
        <div class="subbloco-pontos negativos">
          <h4>Pontos Negativos / Atenção</h4>
          <ul class="lista-pontos">${listaNegativos}</ul>
        </div>
      </div>
    </article>
  `;
}

function renderizarComparacaoModelos() {
  const carro1 = CATALOGO.find((c) => c.id === lados[1].spec.value) || CATALOGO[0];
  const carro2 = CATALOGO.find((c) => c.id === lados[2].spec.value) || CATALOGO[1];

  const htmlPlacar = `
    <div class="grid-placar" id="bloco-placar">
      ${renderizarCardPlacar(carro1, carro2, "v1")}
      ${renderizarCardPlacar(carro2, carro1, "v2")}
    </div>
  `;

  const htmlMatriz = renderizarMatrizTecnica(carro1, carro2);

  const htmlAnalise = `
    <div class="grid-analise-dupla">
      ${renderizarCardAnalise(carro1, "v1", "Veículo 1")}
      ${renderizarCardAnalise(carro2, "v2", "Veículo 2")}
    </div>
  `;

  resultadoModelos.innerHTML = htmlPlacar + htmlMatriz + htmlAnalise;
  atualizarSeoEUrl(carro1, carro2);
}

function renderizarCardPlacarMarca(marca, rival, ladoClasse) {
  const mediaMarca = ((marca.manutencaoNota + marca.revendaNota + marca.redeNota + marca.posVendaNota) / 4).toFixed(1);
  const mediaRival = ((rival.manutencaoNota + rival.revendaNota + rival.redeNota + rival.posVendaNota) / 4).toFixed(1);
  const venceuGeral = Number(mediaMarca) > Number(mediaRival) ? "vencedor" : "";

  return `
    <article class="card-placar ${ladoClasse}">
      <div>
        <div class="badges-linha">
          <span class="badge-marca">${marca.pais}</span>
        </div>
        <h2 class="placar-titulo">${marca.nome}</h2>
      </div>
      <div class="placar-preco-box ${venceuGeral}">
        <span class="placar-preco-label">Média Geral AutoCompara</span>
        <span class="placar-preco-valor">${mediaMarca} / 10</span>
      </div>
    </article>
  `;
}

function renderizarComparacaoMarcas() {
  const m1 = MARCAS.find((m) => m.id === selectMarca1.value);
  const m2 = MARCAS.find((m) => m.id === selectMarca2.value);

  const htmlPlacar = `
    <div class="grid-placar">
      ${renderizarCardPlacarMarca(m1, m2, "v1")}
      ${renderizarCardPlacarMarca(m2, m1, "v2")}
    </div>
  `;

  const htmlMatriz = `
    <div class="bloco">
      <div class="bloco-cabecalho">
        <div>
          <span class="bloco-eyebrow">Índices</span>
          <h3 class="bloco-titulo">Comparativo de Pós-Venda e Mercado</h3>
        </div>
      </div>
      <div class="matriz-corpo">
        ${renderizarLinhaMatriz(
          "Manutenção",
          `${m1.manutencaoNota}/10 — ${m1.manutencaoTexto}`,
          `${m2.manutencaoNota}/10 — ${m2.manutencaoTexto}`,
          {
            vence1: m1.manutencaoNota > m2.manutencaoNota,
            vence2: m2.manutencaoNota > m1.manutencaoNota,
            barra1: m1.manutencaoNota * 10,
            barra2: m2.manutencaoNota * 10
          }
        )}
        ${renderizarLinhaMatriz(
          "Liquidez e Revenda",
          `${m1.revendaNota}/10 — ${m1.revendaTexto}`,
          `${m2.revendaNota}/10 — ${m2.revendaTexto}`,
          {
            vence1: m1.revendaNota > m2.revendaNota,
            vence2: m2.revendaNota > m1.revendaNota,
            barra1: m1.revendaNota * 10,
            barra2: m2.revendaNota * 10
          }
        )}
        ${renderizarLinhaMatriz(
          "Rede Autorizada",
          `${m1.redeNota}/10 — ${m1.redeTexto}`,
          `${m2.redeNota}/10 — ${m2.redeTexto}`,
          {
            vence1: m1.redeNota > m2.redeNota,
            vence2: m2.redeNota > m1.redeNota,
            barra1: m1.redeNota * 10,
            barra2: m2.redeNota * 10
          }
        )}
        ${renderizarLinhaMatriz(
          "Atendimento Pós-venda",
          `${m1.posVendaNota}/10 — ${m1.posVendaTexto}`,
          `${m2.posVendaNota}/10 — ${m2.posVendaTexto}`,
          {
            vence1: m1.posVendaNota > m2.posVendaNota,
            vence2: m2.posVendaNota > m1.posVendaNota,
            barra1: m1.posVendaNota * 10,
            barra2: m2.posVendaNota * 10
          }
        )}
      </div>
    </div>
  `;

  const htmlAnalise = `
    <div class="grid-analise-dupla">
      ${renderizarCardAnalise({ marca: "", modelo: m1.nome, ano: m1.pais, positivos: m1.positivos, negativos: m1.negativos }, "v1", "Montadora 1")}
      ${renderizarCardAnalise({ marca: "", modelo: m2.nome, ano: m2.pais, positivos: m2.positivos, negativos: m2.negativos }, "v2", "Montadora 2")}
    </div>
  `;

  resultadoMarcas.innerHTML = htmlPlacar + htmlMatriz + htmlAnalise;
}

[1, 2].forEach((lado) => {
  lados[lado].marca.addEventListener("change", () => {
    atualizarCascataLado(lado, "marca");
    renderizarComparacaoModelos();
  });

  lados[lado].modelo.addEventListener("change", () => {
    atualizarCascataLado(lado, "modelo");
    renderizarComparacaoModelos();
  });

  lados[lado].ano.addEventListener("change", () => {
    atualizarCascataLado(lado, "ano");
    renderizarComparacaoModelos();
  });

  lados[lado].spec.addEventListener("change", () => {
    renderizarComparacaoModelos();
  });

  configurarBuscaRapida(lado);
});

btnInverter.addEventListener("click", () => {
  const carro1 = CATALOGO.find((c) => c.id === lados[1].spec.value);
  const carro2 = CATALOGO.find((c) => c.id === lados[2].spec.value);
  const base = obterCatalogoFiltrado();

  sincronizarLadoPorVeiculo(1, carro2, base);
  sincronizarLadoPorVeiculo(2, carro1, base);
  renderizarComparacaoModelos();
});

btnCompartilhar.addEventListener("click", () => {
  navigator.clipboard.writeText(window.location.href).then(() => {
    const textoOriginal = btnCompartilhar.textContent;
    btnCompartilhar.textContent = "Link copiado!";
    setTimeout(() => {
      btnCompartilhar.textContent = textoOriginal;
    }, 2000);
  });
});

btnToggleSeletores.addEventListener("click", () => {
  const estaRecolhido = conteudoSeletores.classList.toggle("recolhido");
  btnToggleSeletores.setAttribute("aria-expanded", String(!estaRecolhido));
  btnToggleSeletores.textContent = estaRecolhido ? "Alterar veículos ▼" : "Recolher seletores ▲";
});

btnStickyTopo.addEventListener("click", () => {
  conteudoSeletores.classList.remove("recolhido");
  btnToggleSeletores.setAttribute("aria-expanded", "true");
  btnToggleSeletores.textContent = "Recolher seletores ▲";
  blocoSeletores.scrollIntoView({ behavior: "smooth", block: "start" });
});

window.addEventListener("scroll", () => {
  const secaoModelosAtiva = document.getElementById("secao-modelos").classList.contains("ativa");
  const placar = document.getElementById("bloco-placar");
  if (!secaoModelosAtiva || !placar) {
    barraSticky.classList.remove("visivel");
    barraSticky.setAttribute("aria-hidden", "true");
    return;
  }

  const rect = placar.getBoundingClientRect();
  const mostrar = rect.bottom < 0;
  barraSticky.classList.toggle("visivel", mostrar);
  barraSticky.setAttribute("aria-hidden", String(!mostrar));
}, { passive: true });

botoesPropulsao.forEach((btn) => {
  btn.addEventListener("click", () => {
    botoesPropulsao.forEach((b) => b.classList.remove("ativa"));
    btn.classList.add("ativa");
    propulsaoAtual = btn.dataset.prop;
    aplicarFiltrosGlobais();
    renderizarComparacaoModelos();
  });
});

botoesCategoria.forEach((btn) => {
  btn.addEventListener("click", () => {
    botoesCategoria.forEach((b) => b.classList.remove("ativa"));
    btn.classList.add("ativa");
    categoriaAtual = btn.dataset.cat;
    aplicarFiltrosGlobais();
    renderizarComparacaoModelos();
  });
});

botoesAtalho.forEach((btn) => {
  btn.addEventListener("click", () => {
    resetarPillsParaTodos();
    const carro1 = CATALOGO.find((c) => c.id === btn.dataset.c1) || CATALOGO[0];
    const carro2 = CATALOGO.find((c) => c.id === btn.dataset.c2) || CATALOGO[1];
    sincronizarLadoPorVeiculo(1, carro1, CATALOGO);
    sincronizarLadoPorVeiculo(2, carro2, CATALOGO);
    renderizarComparacaoModelos();
  });
});

selectMarca1.addEventListener("change", renderizarComparacaoMarcas);
selectMarca2.addEventListener("change", renderizarComparacaoMarcas);

botoesAba.forEach((btn) => {
  btn.addEventListener("click", () => {
    botoesAba.forEach((b) => b.classList.remove("ativa"));
    secoes.forEach((s) => s.classList.remove("ativa"));

    btn.classList.add("ativa");
    document.getElementById(`secao-${btn.dataset.aba}`).classList.add("ativa");
    barraSticky.classList.remove("visivel");
    barraSticky.setAttribute("aria-hidden", "true");
  });
});

iniciarDados();
renderizarComparacaoModelos();
renderizarComparacaoMarcas();