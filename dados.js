const CARROS = [
  {
    "id": "onix-ltz-turbo",
    "categoria": "Hatch",
    "marca": "Chevrolet",
    "modelo": "Onix LTZ 1.0 Turbo",
    "ano": 2023,
    "preco": 76737,
    "codigoFipe": "004515-2",
    "mesReferencia": "dezembro de 2026",
    "fipeBusca": {
      "marca": "chevrolet",
      "palavras": [
        "onix",
        "ltz",
        "1.0",
        "tb",
        "aut"
      ],
      "excluir": [
        "plus",
        "sedan"
      ],
      "ano": 2023
    },
    "motor": "1.0 Turbo Flex",
    "potencia": 116,
    "cambio": "Automático 6 marchas",
    "consumoCidade": 11.9,
    "consumoEstrada": 15.1,
    "portaMalas": 303,
    "positivos": [
      "Excelente consumo de combustível na estrada",
      "6 airbags e controle de estabilidade de série",
      "Alta liquidez e facilidade de revenda"
    ],
    "negativos": [
      "Correia dentada banhada a óleo exige manutenção rigorosa com óleo específico",
      "Frente muito baixa raspa com facilidade em valetas",
      "Acabamento interno simples com excesso de plástico rígido"
    ]
  },
  {
    "id": "hb20-platinum-tgdi",
    "categoria": "Hatch",
    "marca": "Hyundai",
    "modelo": "HB20 Platinum 1.0 TGDI",
    "ano": 2023,
    "preco": 82667,
    "codigoFipe": "015209-9",
    "mesReferencia": "dezembro de 2026",
    "fipeBusca": {
      "marca": "hyundai",
      "palavras": [
        "hb20",
        "platinum",
        "1.0",
        "tb",
        "aut"
      ],
      "excluir": [
        "plus",
        "hb20s"
      ],
      "ano": 2023
    },
    "motor": "1.0 Turbo GDI Flex",
    "potencia": 120,
    "cambio": "Automático 6 marchas",
    "consumoCidade": 11.5,
    "consumoEstrada": 14.3,
    "portaMalas": 300,
    "positivos": [
      "Motor 1.0 turbo com injeção direta e respostas ágeis",
      "Bom pacote de tecnologia e painel digital",
      "5 anos de garantia de fábrica (quando revisado na rede)"
    ],
    "negativos": [
      "Suspensão firme transmite imperfeições do asfalto ruim",
      "Espaço interno traseiro limitado para adultos altos",
      "Seguro costuma ser mais caro que a média da categoria"
    ]
  },
  {
    "id": "polo-comfortline-tsi",
    "categoria": "Hatch",
    "marca": "Volkswagen",
    "modelo": "Polo Comfortline 1.0 TSI",
    "ano": 2023,
    "preco": 82541,
    "codigoFipe": "005535-2",
    "mesReferencia": "dezembro de 2026",
    "fipeBusca": {
      "marca": "volkswagen",
      "palavras": [
        "polo",
        "comfortline",
        "tsi"
      ],
      "excluir": [
        "gts",
        "track"
      ],
      "ano": 2023
    },
    "motor": "1.0 Turbo Flex",
    "potencia": 116,
    "cambio": "Automático 6 marchas",
    "consumoCidade": 11.8,
    "consumoEstrada": 14.7,
    "portaMalas": 300,
    "positivos": [
      "Ótima estabilidade e dirigibilidade em curvas",
      "Plataforma MQB moderna e segura",
      "Saída de ar-condicionado para o banco traseiro"
    ],
    "negativos": [
      "Acabamento interno simplificado após a reestilização de 2023",
      "Atraso perceptível na resposta inicial do acelerador (delay)",
      "Freios traseiros a tambor nas versões 1.0 TSI"
    ]
  },
  {
    "id": "argo-drive-13",
    "categoria": "Hatch",
    "marca": "Fiat",
    "modelo": "Argo Drive 1.3",
    "ano": 2023,
    "preco": 73500,
    "codigoFipe": "",
    "mesReferencia": "",
    "fipeBusca": {
      "marca": "fiat",
      "palavras": [
        "argo",
        "drive",
        "1.3"
      ],
      "excluir": [
        "aut",
        "cvt",
        "s-design",
        "trekking"
      ],
      "ano": 2023
    },
    "motor": "1.3 Firefly Aspirado",
    "potencia": 107,
    "cambio": "Manual 5 marchas",
    "consumoCidade": 12.6,
    "consumoEstrada": 14.7,
    "portaMalas": 300,
    "positivos": [
      "Manutenção simples e barata com corrente de comando no motor",
      "Boa altura em relação ao solo para ruas esburacadas",
      "Custo de aquisição mais acessível que os rivais turbo"
    ],
    "negativos": [
      "Desempenho modesto em ultrapassagens na estrada com carro cheio",
      "Apenas 2 airbags frontais na linha 2023",
      "Isolamento acústico simples em rotações mais altas"
    ]
  },
  {
    "id": "corolla-xei-20",
    "categoria": "Sedan",
    "marca": "Toyota",
    "modelo": "Corolla XEi 2.0",
    "ano": 2021,
    "preco": 114736,
    "codigoFipe": "002111-3",
    "mesReferencia": "dezembro de 2026",
    "fipeBusca": {
      "marca": "toyota",
      "palavras": [
        "corolla",
        "xei",
        "2.0",
        "aut"
      ],
      "excluir": [
        "cross",
        "hybrid",
        "altis"
      ],
      "ano": 2021
    },
    "motor": "2.0 Aspirado Flex",
    "potencia": 177,
    "cambio": "CVT 10 marchas simuladas",
    "consumoCidade": 11.6,
    "consumoEstrada": 13.9,
    "portaMalas": 470,
    "positivos": [
      "Referência em confiabilidade mecânica e baixa desvalorização",
      "Suspensão traseira independente garante conforto superior",
      "Porta-malas amplo de 470 litros ideal para famílias"
    ],
    "negativos": [
      "Preço elevado frente a concorrentes do mesmo ano",
      "Central multimídia com visual datado",
      "Frente baixa exige cuidado em rampas íngremes"
    ]
  },
  {
    "id": "civic-exl-20",
    "categoria": "Sedan",
    "marca": "Honda",
    "modelo": "Civic EXL 2.0",
    "ano": 2021,
    "preco": 123205,
    "codigoFipe": "014090-2",
    "mesReferencia": "dezembro de 2026",
    "fipeBusca": {
      "marca": "honda",
      "palavras": [
        "civic",
        "exl",
        "2.0"
      ],
      "excluir": [
        "touring",
        "si",
        "hybrid"
      ],
      "ano": 2021
    },
    "motor": "2.0 Aspirado Flex",
    "potencia": 155,
    "cambio": "CVT 7 marchas simuladas",
    "consumoCidade": 10.6,
    "consumoEstrada": 13.0,
    "portaMalas": 519,
    "positivos": [
      "Posição de dirigir baixa e excelente estabilidade em rodovias",
      "Porta-malas gigante de 519 litros",
      "Liquidez muito alta e baixa desvalorização"
    ],
    "negativos": [
      "Vão livre do solo baixo exige atenção em lombadas e valetas",
      "Isolamento acústico deixa passar ruído de rodagem",
      "Custo de peças de acabamento elevado"
    ]
  },
  {
    "id": "tcross-comfortline-tsi",
    "categoria": "SUV",
    "marca": "Volkswagen",
    "modelo": "T-Cross Comfortline 1.0 TSI",
    "ano": 2023,
    "preco": 118500,
    "codigoFipe": "",
    "mesReferencia": "",
    "fipeBusca": {
      "marca": "volkswagen",
      "palavras": [
        "t-cross",
        "comfortline"
      ],
      "excluir": [
        "highline",
        "sense"
      ],
      "ano": 2023
    },
    "motor": "1.0 Turbo Flex",
    "potencia": 128,
    "cambio": "Automático 6 marchas",
    "consumoCidade": 11.8,
    "consumoEstrada": 14.2,
    "portaMalas": 373,
    "positivos": [
      "Excelente espaço interno traseiro graças ao entre-eixos alongado",
      "Bom desempenho com motor 200 TSI e consumo equilibrado",
      "Nota máxima em testes de segurança (Latin NCAP)"
    ],
    "negativos": [
      "Acabamento interno simples para um SUV nessa faixa de preço",
      "Porta-malas de 373 litros é menor que o de rivais diretos",
      "Suspensão mais firme em pisos irregulares"
    ]
  },
  {
    "id": "creta-comfort-tgdi",
    "categoria": "SUV",
    "marca": "Hyundai",
    "modelo": "Creta Comfort 1.0 TGDI",
    "ano": 2023,
    "preco": 101559,
    "codigoFipe": "015200-5",
    "mesReferencia": "dezembro de 2026",
    "fipeBusca": {
      "marca": "hyundai",
      "palavras": [
        "creta",
        "comfort",
        "1.0"
      ],
      "excluir": [
        "limited",
        "platinum",
        "ultimate",
        "n line"
      ],
      "ano": 2023
    },
    "motor": "1.0 Turbo GDI Flex",
    "potencia": 120,
    "cambio": "Automático 6 marchas",
    "consumoCidade": 11.6,
    "consumoEstrada": 12.8,
    "portaMalas": 422,
    "positivos": [
      "Bom porta-malas de 422 litros e cabine espaçosa",
      "6 airbags e freio a disco nas quatro rodas de série",
      "Conforto de rodagem equilibrado para uso urbano"
    ],
    "negativos": [
      "Consumo rodoviário apenas mediano devido à aerodinâmica",
      "Visual divide opiniões e impacta na procura de algumas versões",
      "Desempenho justo com o carro carregado em subidas"
    ]
  },
  {
    "id": "compass-longitude-t270",
    "categoria": "SUV",
    "marca": "Jeep",
    "modelo": "Compass Longitude 1.3 T270",
    "ano": 2023,
    "preco": 146000,
    "codigoFipe": "",
    "mesReferencia": "",
    "fipeBusca": {
      "marca": "jeep",
      "palavras": [
        "compass",
        "longitude",
        "1.3"
      ],
      "excluir": [
        "diesel",
        "4x4",
        "hybrid",
        "4xe",
        "serie"
      ],
      "ano": 2023
    },
    "motor": "1.3 Turbo Flex (185 cv)",
    "potencia": 185,
    "cambio": "Automático 6 marchas",
    "consumoCidade": 10.4,
    "consumoEstrada": 12.1,
    "portaMalas": 410,
    "positivos": [
      "Acabamento interno superior ao dos SUVs compactos",
      "Motor 1.3 turbo forte com excelente torque em retomadas",
      "Bom pacote de conforto e estabilidade em viagens"
    ],
    "negativos": [
      "Histórico de atenção com o trocador de calor do câmbio em unidades sem manutenção preventiva",
      "Consumo urbano elevado no etanol",
      "Custo de seguro e manutenção acima da média"
    ]
  },
  {
    "id": "strada-freedom-13-cd",
    "categoria": "Picape",
    "marca": "Fiat",
    "modelo": "Strada Freedom 1.3 Cabine Dupla",
    "ano": 2023,
    "preco": 92571,
    "codigoFipe": "001530-0",
    "mesReferencia": "dezembro de 2026",
    "fipeBusca": {
      "marca": "fiat",
      "palavras": [
        "strada",
        "freedom",
        "1.3",
        "cd"
      ],
      "excluir": [
        "cs",
        "volcano",
        "ranch",
        "ultra"
      ],
      "ano": 2023
    },
    "motor": "1.3 Firefly Aspirado",
    "potencia": 107,
    "cambio": "Manual 5 marchas",
    "consumoCidade": 12.1,
    "consumoEstrada": 13.3,
    "portaMalas": 844,
    "positivos": [
      "Líder de mercado com baixíssima desvalorização na revenda",
      "Caçamba de 844 litros e suspensão traseira robusta para carga",
      "Manutenção barata e mecânica amplamente conhecida"
    ],
    "negativos": [
      "Espaço no banco traseiro apertado para adultos",
      "Desempenho limitado na estrada quando carregada",
      "Preço elevado pelo nível de acabamento simples"
    ]
  }
];

const MARCAS = [
  {
    "id": "chevrolet",
    "nome": "Chevrolet",
    "pais": "Estados Unidos",
    "manutencaoNota": 8,
    "manutencaoTexto": "Acessível (ampla oferta de peças paralelas)",
    "revendaNota": 9,
    "revendaTexto": "Muito alta nos modelos compactos",
    "redeNota": 9,
    "redeTexto": "Capilaridade nacional forte",
    "posVendaNota": 7,
    "posVendaTexto": "Na média do mercado",
    "positivos": [
      "Fácil revenda em praticamente qualquer região do Brasil",
      "Mecânicos independentes conhecem bem a linha",
      "Bom equilíbrio entre consumo e desempenho nos motores recentes"
    ],
    "negativos": [
      "Dependência de óleo específico nos motores com correia banhada",
      "Acabamento interno geralmente inferior ao de rivais diretos"
    ]
  },
  {
    "id": "toyota",
    "nome": "Toyota",
    "pais": "Japão",
    "manutencaoNota": 7,
    "manutencaoTexto": "Peças caras, mas raramente quebram",
    "revendaNota": 10,
    "revendaTexto": "Menor desvalorização do mercado brasileiro",
    "redeNota": 8,
    "redeTexto": "Forte nas capitais e cidades médias",
    "posVendaNota": 10,
    "posVendaTexto": "Referência em atendimento e transparência",
    "positivos": [
      "Durabilidade mecânica acima da média do setor",
      "Revisões com preços tabelados e transparentes",
      "Excelente valor de revenda mesmo com alta quilometragem"
    ],
    "negativos": [
      "Carros custam mais caro tanto novos quanto usados",
      "Lista de equipamentos tecnológicos costuma ser conservadora"
    ]
  },
  {
    "id": "honda",
    "nome": "Honda",
    "pais": "Japão",
    "manutencaoNota": 7,
    "manutencaoTexto": "Peças originais caras, baixa incidência de defeitos",
    "revendaNota": 10,
    "revendaTexto": "Altíssima procura no mercado de seminovos",
    "redeNota": 8,
    "redeTexto": "Bem estruturada nos principais centros",
    "posVendaNota": 9,
    "posVendaTexto": "Alto índice de fidelidade dos clientes",
    "positivos": [
      "Confiabilidade mecânica e durabilidade de câmbio CVT",
      "Excelente liquidez e retenção de valor",
      "Boa ergonomia e acerto dinâmico dos veículos"
    ],
    "negativos": [
      "Preços de aquisição e peças de reposição elevados",
      "Gama de modelos mais enxuta no Brasil"
    ]
  },
  {
    "id": "volkswagen",
    "nome": "Volkswagen",
    "pais": "Alemanha",
    "manutencaoNota": 8,
    "manutencaoTexto": "Fácil manutenção e peças abundantes",
    "revendaNota": 9,
    "revendaTexto": "Alta liquidez em toda a linha",
    "redeNota": 9,
    "redeTexto": "Uma das maiores redes do país",
    "posVendaNota": 7,
    "posVendaTexto": "Varia bastante conforme a concessionária",
    "positivos": [
      "Excelente acerto de suspensão e dirigibilidade",
      "Motores TSI oferecem bom torque em baixas rotações",
      "Facilidade para encontrar peças de reposição"
    ],
    "negativos": [
      "Uso intenso de plástico rígido no interior dos modelos de entrada",
      "Custo de seguro elevado em modelos visados"
    ]
  },
  {
    "id": "hyundai",
    "nome": "Hyundai",
    "pais": "Coreia do Sul",
    "manutencaoNota": 8,
    "manutencaoTexto": "Preços de revisão competitivos",
    "revendaNota": 8,
    "revendaTexto": "Boa procura no mercado de seminovos",
    "redeNota": 8,
    "redeTexto": "Bem distribuída no país",
    "posVendaNota": 8,
    "posVendaTexto": "Bom índice de satisfação dos proprietários",
    "positivos": [
      "Garantia de 5 anos transmite segurança ao comprador",
      "Bom nível de equipamentos e design atualizado",
      "Conjunto mecânico confiável"
    ],
    "negativos": [
      "Peças de lataria e faróis têm custo elevado",
      "Suspensão tende a ser mais rígida para o padrão brasileiro"
    ]
  },
  {
    "id": "fiat",
    "nome": "Fiat",
    "pais": "Itália",
    "manutencaoNota": 9,
    "manutencaoTexto": "Uma das manutenções mais baratas do Brasil",
    "revendaNota": 8,
    "revendaTexto": "Forte giro comercial",
    "redeNota": 10,
    "redeTexto": "Maior capilaridade de concessionárias do país",
    "posVendaNota": 6,
    "posVendaTexto": "Atendimento irregular fora dos grandes centros",
    "positivos": [
      "Custo de manutenção e cesta de peças muito competitivos",
      "Suspensão robusta adaptada ao solo brasileiro",
      "Presença em praticamente todo o interior do Brasil"
    ],
    "negativos": [
      "Alguns modelos demoram a receber atualizações de segurança",
      "Desvalorização maior nas versões topo de linha"
    ]
  },
  {
    "id": "jeep",
    "nome": "Jeep",
    "pais": "Estados Unidos",
    "manutencaoNota": 6,
    "manutencaoTexto": "Revisões e peças com custo de categoria superior",
    "revendaNota": 8,
    "revendaTexto": "Boa liquidez no segmento de SUVs",
    "redeNota": 8,
    "redeTexto": "Forte presença compartilhada com o grupo Stellantis",
    "posVendaNota": 7,
    "posVendaTexto": "Regular a bom conforme a região",
    "positivos": [
      "Bom nível de acabamento interno e conforto",
      "Forte apelo de marca no segmento de SUVs",
      "Boa oferta de equipamentos de série"
    ],
    "negativos": [
      "Custo de manutenção e seguro acima da média",
      "Consumo de combustível elevado nos modelos flex mais pesados"
    ]
  }
];
