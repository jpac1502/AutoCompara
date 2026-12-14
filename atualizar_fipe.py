from datetime import date
import itertools
import json
import time
import urllib.request

BASE_URL = "https://parallelum.com.br/fipe/api/v1/carros"
SITE_URL = "https://jpac1502.github.io/AutoCompara/"
HEADERS = {"User-Agent": "Mozilla/5.0"}


def get_json(url):
    req = urllib.request.Request(url, headers=HEADERS)
    with urllib.request.urlopen(req, timeout=15) as resp:
        return json.loads(resp.read().decode("utf-8"))


def buscar_preco_fipe(busca):
    marcas = get_json(f"{BASE_URL}/marcas")
    marca_alvo = next(
        (m for m in marcas if busca["marca"].lower() in m["nome"].lower()),
        None,
    )
    if not marca_alvo:
        return None

    time.sleep(0.3)
    dados_modelos = get_json(f"{BASE_URL}/marcas/{marca_alvo['codigo']}/modelos")
    palavras = [p.lower() for p in busca["palavras"]]
    excluir = [e.lower() for e in busca.get("excluir", [])]

    candidatos = [
        m for m in dados_modelos["modelos"]
        if all(p in m["nome"].lower() for p in palavras)
        and not any(e in m["nome"].lower() for e in excluir)
    ]
    if not candidatos:
        return None

    modelo_alvo = min(candidatos, key=lambda m: len(m["nome"]))

    time.sleep(0.3)
    anos = get_json(
        f"{BASE_URL}/marcas/{marca_alvo['codigo']}/modelos/{modelo_alvo['codigo']}/anos"
    )
    ano_str = str(busca["ano"])
    ano_alvo = next(
        (a for a in anos if a["codigo"].startswith(f"{ano_str}-")),
        None,
    )
    if not ano_alvo:
        return None

    time.sleep(0.3)
    detalhe = get_json(
        f"{BASE_URL}/marcas/{marca_alvo['codigo']}/modelos/{modelo_alvo['codigo']}/anos/{ano_alvo['codigo']}"
    )
    valor_limpo = detalhe["Valor"].replace("R$", "").replace(".", "").split(",")[0].strip()

    return {
        "preco": int(valor_limpo),
        "codigoFipe": detalhe["CodigoFipe"],
        "mesReferencia": detalhe["MesReferencia"].strip()
    }


def gerar_sitemap(carros):
    hoje = date.today().isoformat()
    urls = [
        f"  <url>\n    <loc>{SITE_URL}</loc>\n    <lastmod>{hoje}</lastmod>\n    <priority>1.0</priority>\n  </url>"
    ]

    for c1, c2 in itertools.combinations(carros, 2):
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

    for carro in catalogo["carros"]:
        print(f"Consultando FIPE: {carro['marca']} {carro['modelo']} ({carro['ano']})...")
        try:
            resultado = buscar_preco_fipe(carro["fipeBusca"])
            if resultado:
                carro["preco"] = resultado["preco"]
                carro["codigoFipe"] = resultado["codigoFipe"]
                carro["mesReferencia"] = resultado["mesReferencia"]
                preco_fmt = f"{resultado['preco']:,}".replace(",", ".")
                print(f"  -> R$ {preco_fmt} | FIPE {resultado['codigoFipe']} ({resultado['mesReferencia']})")
            else:
                print("  -> Modelo nao encontrado na tabela FIPE, mantendo preco atual.")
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