const CARROS = [
  {
    id: "onix-ltz-turbo",
    marca: "Chevrolet",
    modelo: "Onix LTZ 1.0 Turbo",
    ano: 2023,
    preco: 84500,
    motor: "1.0 Turbo Flex",
    potencia: 116,
    cambio: "Automático 6 marchas",
    consumoCidade: 11.9,
    consumoEstrada: 15.1,
    portaMalas: 303,
    positivos: [
      "Excelente consumo de combustível na estrada",
      "6 airbags e controle de estabilidade de série",
      "Alta liquidez e facilidade de revenda"
    ],
    negativos: [
      "Correia dentada banhada a óleo exige manutenção rigorosa com óleo específico",
      "Frente muito baixa raspa com facilidade em valetas",
      "Acabamento interno simples com excesso de plástico rígido"
    ]
  },
  {
    id: "hb20-platinum-tgdi",
    marca: "Hyundai",
    modelo: "HB20 Platinum 1.0 TGDI",
    ano: 2023,
    preco: 86900,
    motor: "1.0 Turbo GDI Flex",
    potencia: 120,
    cambio: "Automático 6 marchas",
    consumoCidade: 11.5,
    consumoEstrada: 14.3,
    portaMalas: 300,
    positivos: [
      "Motor 1.0 turbo com injeção direta e respostas ágeis",
      "Bom pacote de tecnologia e painel digital",
      "5 anos de garantia de fábrica (quando revisado na rede)"
    ],
    negativos: [
      "Suspensão firme transmite imperfeições do asfalto ruim",
      "Espaço interno traseiro limitado para adultos altos",
      "Seguro costuma ser mais caro que a média da categoria"
    ]
  },
  {
    id: "polo-comfortline-tsi",
    marca: "Volkswagen",
    modelo: "Polo Comfortline 1.0 TSI",
    ano: 2023,
    preco: 88200,
    motor: "1.0 Turbo Flex",
    potencia: 116,
    cambio: "Automático 6 marchas",
    consumoCidade: 11.8,
    consumoEstrada: 14.7,
    portaMalas: 300,
    positivos: [
      "Ótima estabilidade e dirigibilidade em curvas",
      "Plataforma MQB moderna e segura",
      "Saída de ar-condicionado para o banco traseiro"
    ],
    negativos: [
      "Acabamento interno simplificado após a reestilização de 2023",
      "Atraso perceptível na resposta inicial do acelerador (delay)",
      "Freios traseiros a tambor nas versões 1.0 TSI"
    ]
  },
  {
    id: "corolla-xei-20",
    marca: "Toyota",
    modelo: "Corolla XEi 2.0",
    ano: 2021,
    preco: 122000,
    motor: "2.0 Aspirado Flex",
    potencia: 177,
    cambio: "CVT 10 marchas simuladas",
    consumoCidade: 11.6,
    consumoEstrada: 13.9,
    portaMalas: 470,
    positivos: [
      "Referência em confiabilidade mecânica e baixa desvalorização",
      "Suspensão traseira independente garante conforto superior",
      "Porta-malas amplo de 470 litros ideal para famílias"
    ],
    negativos: [
      "Preço elevado frente a concorrentes do mesmo ano",
      "Central multimídia com visual datado",
      "Frente baixa exige cuidado em rampas íngremes"
    ]
  },
  {
    id: "argo-drive-13",
    marca: "Fiat",
    modelo: "Argo Drive 1.3",
    ano: 2023,
    preco: 73500,
    motor: "1.3 Firefly Aspirado",
    potencia: 107,
    cambio: "Manual 5 marchas",
    consumoCidade: 12.6,
    consumoEstrada: 14.7,
    portaMalas: 300,
    positivos: [
      "Manutenção simples e barata com corrente de comando no motor",
      "Boa altura em relação ao solo para ruas esburacadas",
      "Custo de aquisição mais acessível que os rivais turbo"
    ],
    negativos: [
      "Desempenho modesto em ultrapassagens na estrada com carro cheio",
      "Apenas 2 airbags frontais na linha 2023",
      "Isolamento acústico simples em rotações mais altas"
    ]
  }
];

const MARCAS = [
  {
    id: "chevrolet",
    nome: "Chevrolet",
    pais: "Estados Unidos",
    manutencaoNota: 8,
    manutencaoTexto: "Acessível (ampla oferta de peças paralelas)",
    revendaNota: 9,
    revendaTexto: "Muito alta nos modelos compactos",
    redeNota: 9,
    redeTexto: "Capilaridade nacional forte",
    posVendaNota: 7,
    posVendaTexto: "Na média do mercado",
    positivos: [
      "Fácil revenda em praticamente qualquer região do Brasil",
      "Mecânicos independentes conhecem bem a linha",
      "Bom equilíbrio entre consumo e desempenho nos motores recentes"
    ],
    negativos: [
      "Dependência de óleo específico nos motores com correia banhada",
      "Acabamento interno geralmente inferior ao de rivais diretos"
    ]
  },
  {
    id: "toyota",
    nome: "Toyota",
    pais: "Japão",
    manutencaoNota: 7,
    manutencaoTexto: "Peças caras, mas raramente quebram",
    revendaNota: 10,
    revendaTexto: "Menor desvalorização do mercado brasileiro",
    redeNota: 8,
    redeTexto: "Forte nas capitais e cidades médias",
    posVendaNota: 10,
    posVendaTexto: "Referência em atendimento e transparência",
    positivos: [
      "Durabilidade mecânica acima da média do setor",
      "Revisões com preços tabelados e transparentes",
      "Excelente valor de revenda mesmo com alta quilometragem"
    ],
    negativos: [
      "Carros custam mais caro tanto novos quanto usados",
      "Lista de equipamentos tecnológicos costuma ser conservadora"
    ]
  },
  {
    id: "volkswagen",
    nome: "Volkswagen",
    pais: "Alemanha",
    manutencaoNota: 8,
    manutencaoTexto: "Fácil manutenção e peças abundantes",
    revendaNota: 9,
    revendaTexto: "Alta liquidez em toda a linha",
    redeNota: 9,
    redeTexto: "Uma das maiores redes do país",
    posVendaNota: 7,
    posVendaTexto: "Varia bastante conforme a concessionária",
    positivos: [
      "Excelente acerto de suspensão e dirigibilidade",
      "Motores TSI oferecem bom torque em baixas rotações",
      "Facilidade para encontrar peças de reposição"
    ],
    negativos: [
      "Uso intenso de plástico rígido no interior dos modelos de entrada",
      "Custo de seguro elevado em modelos visados"
    ]
  },
  {
    id: "hyundai",
    nome: "Hyundai",
    pais: "Coreia do Sul",
    manutencaoNota: 8,
    manutencaoTexto: "Preços de revisão competitivos",
    revendaNota: 8,
    revendaTexto: "Boa procura no mercado de seminovos",
    redeNota: 8,
    redeTexto: "Bem distribuída no país",
    posVendaNota: 8,
    posVendaTexto: "Bom índice de satisfação dos proprietários",
    positivos: [
      "Garantia de 5 anos transmite segurança ao comprador",
      "Bom nível de equipamentos e design atualizado",
      "Conjunto mecânico confiável"
    ],
    negativos: [
      "Peças de lataria e faróis têm custo elevado",
      "Suspensão tende a ser mais rígida para o padrão brasileiro"
    ]
  },
  {
    id: "fiat",
    nome: "Fiat",
    pais: "Itália",
    manutencaoNota: 9,
    manutencaoTexto: "Uma das manutenções mais baratas do Brasil",
    revendaNota: 8,
    revendaTexto: "Forte giro comercial",
    redeNota: 10,
    redeTexto: "Maior capilaridade de concessionárias do país",
    posVendaNota: 6,
    posVendaTexto: "Atendimento irregular fora dos grandes centros",
    positivos: [
      "Custo de manutenção e cesta de peças muito competitivos",
      "Suspensão robusta adaptada ao solo brasileiro",
      "Presença em praticamente todo o interior do Brasil"
    ],
    negativos: [
      "Alguns modelos demoram a receber atualizações de segurança",
      "Desvalorização maior nas versões topo de linha"
    ]
  }
];