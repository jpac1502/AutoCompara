from datetime import date
import itertools
import json
import re
import time
import unicodedata
import urllib.error
import urllib.request

BASE_URL = "https://parallelum.com.br/fipe/api/v1/carros"
SITE_URL = "https://jpac1502.github.io/AutoCompara/"
HEADERS = {"User-Agent": "Mozilla/5.0"}

ALVOS_IMPORTACAO = [
    {"marca": "Chevrolet", "modelo_base": "Tracker", "categoria": "SUV", "propulsao": "Combustão", "palavras": ["tracker"], "excluir": ["2.0", "4x4"], "anos": range(2020, 2027), "max_versoes": 4},
    {"marca": "Chevrolet", "modelo_base": "Onix Plus", "categoria": "Sedan", "propulsao": "Combustão", "palavras": ["onix", "plus"], "excluir": [], "anos": range(2020, 2027), "max_versoes": 3},
    {"marca": "Chevrolet", "modelo_base": "S10", "categoria": "Picape", "propulsao": "Combustão", "palavras": ["s10", "pick-up", "cd"], "excluir": ["2.4", "2.5"], "anos": range(2020, 2027), "max_versoes": 3},
    {"marca": "Volkswagen", "modelo_base": "Nivus", "categoria": "SUV", "propulsao": "Combustão", "palavras": ["nivus"], "excluir": [], "anos": range(2021, 2027), "max_versoes": 3},
    {"marca": "Volkswagen", "modelo_base": "Virtus", "categoria": "Sedan", "propulsao": "Combustão", "palavras": ["virtus"], "excluir": [], "anos": range(2020, 2027), "max_versoes": 3},
    {"marca": "Volkswagen", "modelo_base": "Saveiro", "categoria": "Picape", "propulsao": "Combustão", "palavras": ["saveiro"], "excluir": ["cs"], "anos": range(2020, 2027), "max_versoes": 3},
    {"marca": "Fiat", "modelo_base": "Pulse", "categoria": "SUV", "propulsao": "Combustão", "palavras": ["pulse"], "excluir": ["hybrid", "abarth"], "anos": range(2022, 2027), "max_versoes": 3},
    {"marca": "Fiat", "modelo_base": "Fastback", "categoria": "SUV", "propulsao": "Combustão", "palavras": ["fastback"], "excluir": ["hybrid", "abarth"], "anos": range(2023, 2027), "max_versoes": 3},
    {"marca": "Fiat", "modelo_base": "Cronos", "categoria": "Sedan", "propulsao": "Combustão", "palavras": ["cronos"], "excluir": [], "anos": range(2020, 2027), "max_versoes": 3},
    {"marca": "Fiat", "modelo_base": "Mobi", "categoria": "Hatch", "propulsao": "Combustão", "palavras": ["mobi"], "excluir": [], "anos": range(2020, 2027), "max_versoes": 2},
    {"marca": "Fiat", "modelo_base": "Toro", "categoria": "Picape", "propulsao": "Combustão", "palavras": ["toro"], "excluir": [], "anos": range(2020, 2027), "max_versoes": 4},
    {"marca": "Hyundai", "modelo_base": "HB20S", "categoria": "Sedan", "propulsao": "Combustão", "palavras": ["hb20s"], "excluir": [], "anos": range(2020, 2027), "max_versoes": 3},
    {"marca": "Toyota", "modelo_base": "Hilux", "categoria": "Picape", "propulsao": "Combustão", "palavras": ["hilux", "cd"], "excluir": ["chassi", "cab.", "std"], "anos": range(2020, 2027), "max_versoes": 3},
    {"marca": "Toyota", "modelo_base": "Yaris", "categoria": "Hatch", "propulsao": "Combustão", "palavras": ["yaris", "xl"], "excluir": ["sedan", "cross"], "anos": range(2020, 2026), "max_versoes": 2},
    {"marca": "Toyota", "modelo_base": "Yaris Sedan", "categoria": "Sedan", "propulsao": "Combustão", "palavras": ["yaris", "sedan"], "excluir": ["cross"], "anos": range(2020, 2026), "max_versoes": 2},
    {"marca": "Honda", "modelo_base": "HR-V", "categoria": "SUV", "propulsao": "Combustão", "palavras": ["hr-v"], "excluir": [], "anos": range(2020, 2027), "max_versoes": 3},
    {"marca": "Honda", "modelo_base": "City", "categoria": "Sedan", "propulsao": "Combustão", "palavras": ["city", "ex"], "excluir": ["hatchback"], "anos": range(2020, 2027), "max_versoes": 3},
    {"marca": "Nissan", "modelo_base": "Kicks", "categoria": "SUV", "propulsao": "Combustão", "palavras": ["kicks"], "excluir": ["play"], "anos": range(2020, 2027), "max_versoes": 3},
    {"marca": "Nissan", "modelo_base": "Versa", "categoria": "Sedan", "propulsao": "Combustão", "palavras": ["versa"], "excluir": ["v-drive"], "anos": range(2021, 2027), "max_versoes": 3},
    {"marca": "Renault", "modelo_base": "Kwid", "categoria": "Hatch", "propulsao": "Combustão", "palavras": ["kwid"], "excluir": ["e-tech"], "anos": range(2020, 2027), "max_versoes": 3},
    {"marca": "Renault", "modelo_base": "Duster", "categoria": "SUV", "propulsao": "Combustão", "palavras": ["duster"], "excluir": ["oroch"], "anos": range(2020, 2027), "max_versoes": 3},
    {"marca": "Jeep", "modelo_base": "Renegade", "categoria": "SUV", "propulsao": "Combustão", "palavras": ["renegade"], "excluir": ["hybrid", "1.8"], "anos": range(2022, 2027), "max_versoes": 3},
    {"marca": "Jeep", "modelo_base": "Commander", "categoria": "SUV", "propulsao": "Combustão", "palavras": ["commander"], "excluir": [], "anos": range(2022, 2027), "max_versoes": 3},
    {"marca": "Ford", "modelo_base": "Ranger", "categoria": "Picape", "propulsao": "Combustão", "palavras": ["ranger"], "excluir": ["cs", "raptor"], "anos": range(2020, 2027), "max_versoes": 3},
    {"marca": "Caoa Chery", "modelo_base": "Tiggo 5X", "categoria": "SUV", "propulsao": "Combustão", "palavras": ["tiggo", "5x"], "excluir": ["hybrid"], "anos": range(2020, 2026), "max_versoes": 2}
]

SPECS_PADRAO_CATEGORIA = {
    "Hatch": {"potencia": 82, "consumoCidade": 13.2, "consumoEstrada": 15.0, "portaMalas": 290},
    "Sedan": {"potencia": 115, "consumoCidade": 12.1, "consumoEstrada": 14.6, "portaMalas": 470},
    "SUV": {"potencia": 130, "consumoCidade": 11.2, "consumoEstrada": 13.1, "portaMalas": 400},
    "Picape": {"potencia": 170, "consumoCidade": 9.8, "consumoEstrada": 11.5, "portaMalas": 900},
    "Esportivo": {"potencia": 250, "consumoCidade": 8.5, "consumoEstrada": 11.0, "portaMalas": 350}
}

CACHE_MARCAS = None
CACHE_MODELOS = {}


def slugify(texto):
    norm = unicodedata.normalize("NFD", texto)
    sem_acento = "".join(c for c in norm if unicodedata.category(c) != "Mn")
    limpo = re.sub(r"[^a-zA-Z0-9]+", "-", sem_acento.lower()).strip("-")
    return limpo


def get_json(url, tentativas=3):
    for tentativa in range(tentativas):
        time.sleep(0.35)
        try:
            req = urllib.request.Request(url, headers=HEADERS)
            with urllib.request.urlopen(req, timeout=15) as resp:
                return json.loads(resp.read().decode("utf-8"))
        except urllib.error.HTTPError as e:
            if e.code == 429 and tentativa < tentativas - 1:
                print("  [Aviso] Limite temporario da API FIPE (429). Aguardando 8 segundos...")
                time.sleep(8)
                continue
            raise


def obter_marcas():
    global CACHE_MARCAS
    if CACHE_MARCAS is None:
        CACHE_MARCAS = get_json(f"{BASE_URL}/marcas")
    return CACHE_MARCAS


def obter_modelos(codigo_marca):
    if codigo_marca not in CACHE_MODELOS:
        CACHE_MODELOS[codigo_marca] = get_json(f"{BASE_URL}/marcas/{codigo_marca}/modelos")["modelos"]
    return CACHE_MODELOS[codigo_marca]


def interpretar_fipe_nome(nome_fipe, modelo_base, categoria):
    lower = nome_fipe.lower()

    match_litros = re.search(r"\b(\d\.\d)\b", lower)
    litros = match_litros.group(1) if match_litros else "1.0"

    eh_turbo = any(t in lower for t in ["tb", "turbo", "tsi", "tgdi", "t200", "t270", "ecoboost", "tdi"])
    eh_diesel = "diesel" in lower or "tdi" in lower
    combustivel = "Diesel" if eh_diesel else "Flex"
    sobrealimentacao = "Turbo" if eh_turbo else "Aspirado"
    motor = f"{litros} {sobrealimentacao} {combustivel}"

    if "cvt" in lower:
        cambio = "Automático CVT"
    elif any(c in lower for c in ["aut", "tiptronic", "dsg", "s-tronic", "dct", "powershift"]):
        cambio = "Automático"
    else:
        cambio = "Manual"

    padrao_remover = re.compile(re.escape(modelo_base), re.IGNORECASE)
    versao = padrao_remover.sub("", nome_fipe, count=1).strip(" -./")
    if not versao:
        versao = nome_fipe

    base_specs = SPECS_PADRAO_CATEGORIA.get(categoria, SPECS_PADRAO_CATEGORIA["Hatch"])
    potencia = base_specs["potencia"]
    if eh_turbo and potencia < 120:
        potencia = 125
    if eh_diesel and potencia < 180:
        potencia = 190

    return {
        "versao": versao,
        "motor": motor,
        "cambio": cambio,
        "potencia": potencia,
        "consumoCidade": base_specs["consumoCidade"],
        "consumoEstrada": base_specs["consumoEstrada"],
        "portaMalas": base_specs["portaMalas"]
    }


def garantir_marca(catalogo, nome_marca):
    marca_id = slugify(nome_marca)
    if any(m["id"] == marca_id or m["nome"].lower() == nome_marca.lower() for m in catalogo["marcas"]):
        return

    catalogo["marcas"].append({
        "id": marca_id,
        "nome": nome_marca,
        "pais": "Global",
        "manutencaoNota": 7,
        "manutencaoTexto": "Na média do segmento",
        "revendaNota": 8,
        "revendaTexto": "Boa procura no mercado nacional",
        "redeNota": 8,
        "redeTexto": "Presente nas principais capitais e cidades médias",
        "posVendaNota": 7,
        "posVendaTexto": "Atendimento na média do setor",
        "positivos": [
            f"Boa oferta de modelos da {nome_marca} no mercado brasileiro",
            "Rede autorizada estruturada nos principais centros"
        ],
        "negativos": [
            "Custo de peças originais fora da garantia exige pesquisa",
            "Desvalorização varia conforme a versão escolhida"
        ]
    })


def gerar_sitemap(carros):
    hoje = date.today().isoformat()
    urls = [
        f"  <url>\n    <loc>{SITE_URL}</loc>\n    <lastmod>{hoje}</lastmod>\n    <priority>1.0</priority>\n  </url>"
    ]

    for carro in carros:
        anos = sorted(
            [int(a) for a in carro.get("precosPorAno", {str(carro["ano"]): carro["preco"]}).keys()],
            reverse=True,
        )
        for a1, a2 in itertools.combinations(anos, 2):
            id1 = carro["id"] if a1 == carro["ano"] else f"{carro['id']}-{a1}"
            id2 = carro["id"] if a2 == carro["ano"] else f"{carro['id']}-{a2}"
            loc = f"{SITE_URL}?c1={id1}&amp;c2={id2}"
            urls.append(
                f"  <url>\n    <loc>{loc}</loc>\n    <lastmod>{hoje}</lastmod>\n    <priority>0.85</priority>\n  </url>"
            )

    for c1, c2 in itertools.combinations(carros, 2):
        if len(urls) >= 45000:
            break
        loc = f"{SITE_URL}?c1={c1['id']}&amp;c2={c2['id']}"
        urls.append(
            f"  <url>\n    <loc>{loc}</loc>\n    <lastmod>{hoje}</lastmod>\n    <priority>0.8</priority>\n  </url>"
        )

    xml = (
        '<?xml version="1.0" encoding="UTF-8"?>\n'
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
        + "\n".join(urls)
        + "\n</urlset>\n"
    )

    with open("sitemap.xml", "w", encoding="utf-8") as f:
        f.write(xml)


def main():
    with open("catalogo.json", "r", encoding="utf-8") as f:
        catalogo = json.load(f)

    marcas_fipe = obter_marcas()
    ids_existentes = {c["id"] for c in catalogo["carros"]}
    novos_adicionados = 0

    for alvo in ALVOS_IMPORTACAO:
        nome_marca = alvo["marca"]
        modelo_base = alvo["modelo_base"]
        garantir_marca(catalogo, nome_marca)

        marca_fipe = next(
            (m for m in marcas_fipe if nome_marca.lower() in m["nome"].lower()),
            None,
        )
        if not marca_fipe:
            print(f"[Ignorado] Marca nao encontrada na FIPE: {nome_marca}")
            continue

        modelos_fipe = obter_modelos(marca_fipe["codigo"])
        palavras = [p.lower() for p in alvo["palavras"]]
        excluir = [e.lower() for e in alvo.get("excluir", [])]

        candidatos = [
            m for m in modelos_fipe
            if all(p in m["nome"].lower() for p in palavras)
            and not any(e in m["nome"].lower() for e in excluir)
        ]

        candidatos.sort(key=lambda m: len(m["nome"]))
        selecionados = candidatos[: alvo.get("max_versoes", 3)]

        print(f"\nImportando {nome_marca} {modelo_base} ({len(selecionados)} versoes encontradas)...")

        for mod in selecionados:
            novo_id = slugify(f"{nome_marca}-{mod['nome']}")
            if novo_id in ids_existentes:
                print(f"  - Ja existe no catalogo: {mod['nome']}")
                continue

            anos_fipe = get_json(
                f"{BASE_URL}/marcas/{marca_fipe['codigo']}/modelos/{mod['codigo']}/anos"
            )

            precos_por_ano = {}
            for ano in sorted(alvo["anos"], reverse=True):
                ano_str = str(ano)
                ano_item = next(
                    (a for a in anos_fipe if a["codigo"].startswith(f"{ano_str}-")),
                    None,
                )
                if not ano_item:
                    continue

                try:
                    detalhe = get_json(
                        f"{BASE_URL}/marcas/{marca_fipe['codigo']}/modelos/{mod['codigo']}/anos/{ano_item['codigo']}"
                    )
                    valor_limpo = detalhe["Valor"].replace("R$", "").replace(".", "").split(",")[0].strip()
                    precos_por_ano[ano_str] = {
                        "preco": int(valor_limpo),
                        "codigoFipe": detalhe["CodigoFipe"],
                        "mesReferencia": detalhe["MesReferencia"].strip()
                    }
                except Exception:
                    continue

            if not precos_por_ano:
                print(f"  - Sem precos nos anos solicitados: {mod['nome']}")
                continue

            ano_mais_recente = max(int(a) for a in precos_por_ano.keys())
            info_recente = precos_por_ano[str(ano_mais_recente)]
            specs = interpretar_fipe_nome(mod["nome"], modelo_base, alvo["categoria"])

            registro = {
                "id": novo_id,
                "categoria": alvo["categoria"],
                "propulsao": alvo["propulsao"],
                "marca": nome_marca,
                "modeloBase": modelo_base,
                "versao": specs["versao"],
                "modelo": f"{modelo_base} {specs['versao']}".strip(),
                "ano": ano_mais_recente,
                "preco": info_recente["preco"],
                "codigoFipe": info_recente["codigoFipe"],
                "mesReferencia": info_recente["mesReferencia"],
                "precosPorAno": precos_por_ano,
                "fipeBusca": {
                    "marca": nome_marca.lower(),
                    "palavras": [p for p in slugify(mod["nome"]).split("-") if len(p) >= 2][:4],
                    "excluir": alvo.get("excluir", []),
                    "ano": ano_mais_recente
                },
                "motor": specs["motor"],
                "potencia": specs["potencia"],
                "cambio": specs["cambio"],
                "consumoCidade": specs["consumoCidade"],
                "consumoEstrada": specs["consumoEstrada"],
                "portaMalas": specs["portaMalas"],
                "pendenteRevisao": True,
                "positivos": [
                    f"Boa liquidez e facilidade de revenda na linha {modelo_base}",
                    f"Conjunto {specs['motor']} com manutenção conhecida no país",
                    "Rede de assistência ampla em todo o território nacional"
                ],
                "negativos": [
                    "Verifique histórico de revisões e itens específicos desta versão antes da compra",
                    "Custo de seguro e peças varia conforme o ano e pacote de equipamentos"
                ]
            }

            catalogo["carros"].append(registro)
            ids_existentes.add(novo_id)
            novos_adicionados += 1

            anos_txt = ", ".join(sorted(precos_por_ano.keys(), reverse=True))
            preco_fmt = f"{info_recente['preco']:,}".replace(",", ".")
            print(f"  + {registro['modelo']} | {ano_mais_recente}: R$ {preco_fmt} (Anos: {anos_txt})")

    with open("catalogo.json", "w", encoding="utf-8") as f:
        json.dump(catalogo, f, ensure_ascii=False, indent=2)

    conteudo_js = (
        f"const CARROS = {json.dumps(catalogo['carros'], ensure_ascii=False, indent=2)};\n\n"
        f"const MARCAS = {json.dumps(catalogo['marcas'], ensure_ascii=False, indent=2)};\n"
    )

    with open("dados.js", "w", encoding="utf-8") as f:
        f.write(conteudo_js)

    gerar_sitemap(catalogo["carros"])
    print(f"\nConcluido! {novos_adicionados} novas versoes importadas. Total no catalogo: {len(catalogo['carros'])} modelos.")


if __name__ == "__main__":
    main()