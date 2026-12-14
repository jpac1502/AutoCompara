from datetime import date
import itertools
import json
import time
import urllib.request

BASE_URL = "https://parallelum.com.br/fipe/api/v1/carros"
SITE_URL = "https://jpac1502.github.io/AutoCompara/"
HEADERS = {"User-Agent": "Mozilla/5.0"}

CACHE_MARCAS = None
CACHE_MODELOS = {}


def get_json(url):
    time.sleep(0.25)
    req = urllib.request.Request(url, headers=HEADERS)
    with urllib.request.urlopen(req, timeout=15) as resp:
        return json.loads(resp.read().decode("utf-8"))


def obter_marcas():
    global CACHE_MARCAS
    if CACHE_MARCAS is None:
        CACHE_MARCAS = get_json(f"{BASE_URL}/marcas")
    return CACHE_MARCAS


def obter_modelos(codigo_marca):
    if codigo_marca not in CACHE_MODELOS:
        CACHE_MODELOS[codigo_marca] = get_json(f"{BASE_URL}/marcas/{codigo_marca}/modelos")["modelos"]
    return CACHE_MODELOS[codigo_marca]


def buscar_precos_fipe_anos(busca, anos_alvo):
    marcas = obter_marcas()
    marca_alvo = next(
        (m for m in marcas if busca["marca"].lower() in m["nome"].lower()),
        None,
    )
    if not marca_alvo:
        return {}

    modelos = obter_modelos(marca_alvo["codigo"])
    palavras = [p.lower() for p in busca["palavras"]]
    excluir = [e.lower() for e in busca.get("excluir", [])]

    candidatos = [
        m for m in modelos
        if all(p in m["nome"].lower() for p in palavras)
        and not any(e in m["nome"].lower() for e in excluir)
    ]
    if not candidatos:
        return {}

    modelo_alvo = min(candidatos, key=lambda m: len(m["nome"]))
    anos_fipe = get_json(
        f"{BASE_URL}/marcas/{marca_alvo['codigo']}/modelos/{modelo_alvo['codigo']}/anos"
    )

    resultados = {}
    for ano in sorted(anos_alvo, reverse=True):
        ano_str = str(ano)
        ano_fipe = next(
            (a for a in anos_fipe if a["codigo"].startswith(f"{ano_str}-")),
            None,
        )
        if not ano_fipe:
            continue

        try:
            detalhe = get_json(
                f"{BASE_URL}/marcas/{marca_alvo['codigo']}/modelos/{modelo_alvo['codigo']}/anos/{ano_fipe['codigo']}"
            )
            valor_limpo = detalhe["Valor"].replace("R$", "").replace(".", "").split(",")[0].strip()
            resultados[ano_str] = {
                "preco": int(valor_limpo),
                "codigoFipe": detalhe["CodigoFipe"],
                "mesReferencia": detalhe["MesReferencia"].strip()
            }
        except Exception:
            continue

    return resultados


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

    total = len(catalogo["carros"])
    for idx, carro in enumerate(catalogo["carros"], start=1):
        ano_base = carro["ano"]
        anos_candidatos = set(range(ano_base, ano_base - 6, -1))
        if "precosPorAno" in carro:
            anos_candidatos.update(int(a) for a in carro["precosPorAno"].keys())

        print(f"[{idx}/{total}] Consultando FIPE ({min(anos_candidatos)}-{max(anos_candidatos)}): {carro['marca']} {carro['modelo']}...")
        try:
            encontrados = buscar_precos_fipe_anos(carro["fipeBusca"], anos_candidatos)
            if encontrados:
                mapa_atual = {}
                for k, v in carro.get("precosPorAno", {}).items():
                    mapa_atual[k] = v if isinstance(v, dict) else {"preco": v}

                mapa_atual.update(encontrados)
                carro["precosPorAno"] = dict(
                    sorted(mapa_atual.items(), key=lambda item: int(item[0]), reverse=True)
                )

                if str(ano_base) in encontrados:
                    carro["preco"] = encontrados[str(ano_base)]["preco"]
                    carro["codigoFipe"] = encontrados[str(ano_base)]["codigoFipe"]
                    carro["mesReferencia"] = encontrados[str(ano_base)]["mesReferencia"]

                resumo = ", ".join(
                    f"{ano}: R$ {info['preco']:,}".replace(",", ".")
                    for ano, info in sorted(encontrados.items(), key=lambda x: int(x[0]), reverse=True)
                )
                print(f"  -> {resumo}")
            else:
                print("  -> Sem retorno na FIPE, mantendo valores cadastrados.")
        except Exception as erro:
            print(f"  -> Erro na consulta: {erro}")

    with open("catalogo.json", "w", encoding="utf-8") as f:
        json.dump(catalogo, f, ensure_ascii=False, indent=2)

    conteudo_js = (
        f"const CARROS = {json.dumps(catalogo['carros'], ensure_ascii=False, indent=2)};\n\n"
        f"const MARCAS = {json.dumps(catalogo['marcas'], ensure_ascii=False, indent=2)};\n"
    )

    with open("dados.js", "w", encoding="utf-8") as f:
        f.write(conteudo_js)

    gerar_sitemap(catalogo["carros"])
    print("\ndados.js e sitemap.xml atualizados com sucesso.")


if __name__ == "__main__":
    main()