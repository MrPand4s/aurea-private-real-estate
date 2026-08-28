export const lifestyleQuestions = [
  {
    id: "q1",
    step: "01",
    question: "ONDE VOCÊ RESPIRA MELHOR?",
    subtitle: "O cenário geográfico onde seu ritmo encontra o compasso ideal.",
    options: [
      {
        id: "mar",
        label: "MAR",
        sublabel: "Brisa, horizonte azul e o som das ondas.",
        tags: { beach: 3, waterfront: 3, nature: 1 }
      },
      {
        id: "montanha",
        label: "MONTANHA",
        sublabel: "Altitude, ar puro e silêncio das cordilheiras.",
        tags: { mountain: 3, nature: 2, privacy: 2, "panoramic-view": 2 }
      },
      {
        id: "cidade",
        label: "CIDADE",
        sublabel: "Cultura, dinamismo, skyline e conveniência a pé.",
        tags: { urban: 3, walkability: 3, nightlife: 2 }
      },
      {
        id: "campo",
        label: "CAMPO",
        sublabel: "Terra ampla, refúgio verde e ritmo sereno.",
        tags: { nature: 3, privacy: 3, family: 2 }
      }
    ]
  },
  {
    id: "q2",
    step: "02",
    question: "O QUE MAIS IMPORTA?",
    subtitle: "O valor intangível que define seu santuário particular.",
    options: [
      {
        id: "privacidade",
        label: "PRIVACIDADE",
        sublabel: "Discrição absoluta e ausência de interferências visuais.",
        tags: { privacy: 3, mountain: 1, waterfront: 1 }
      },
      {
        id: "conveniencia",
        label: "CONVENIÊNCIA",
        sublabel: "Tudo ao redor com facilidade, tempo ganho e serviços.",
        tags: { urban: 2, walkability: 3, family: 1 }
      },
      {
        id: "natureza",
        label: "NATUREZA",
        sublabel: "Integração biofílica, ar puro e biodiversidade nativa.",
        tags: { nature: 3, mountain: 2, beach: 1 }
      },
      {
        id: "vida-urbana",
        label: "VIDA URBANA",
        sublabel: "Alta gastronomia, arte contemporânea e conexões.",
        tags: { urban: 3, nightlife: 3, walkability: 2 }
      }
    ]
  },
  {
    id: "q3",
    step: "03",
    question: "QUAL O MOMENTO?",
    subtitle: "O propósito da propriedade em sua trajetória de vida.",
    options: [
      {
        id: "morar",
        label: "MORAR",
        sublabel: "Endereço principal definitivo com toda infraestrutura.",
        tags: { family: 3, urban: 2, mountain: 1 }
      },
      {
        id: "segunda-residencia",
        label: "SEGUNDA RESIDÊNCIA",
        sublabel: "Refúgio de finais de semana, férias e celebrações.",
        tags: { beach: 2, mountain: 2, waterfront: 2, privacy: 2 }
      },
      {
        id: "investir",
        label: "INVESTIR",
        sublabel: "Preservação de capital, liquidez nobre e valorização patrimonial.",
        tags: { investment: 4, urban: 1, beach: 1 }
      },
      {
        id: "mudar-de-vida",
        label: "MUDAR DE VIDA",
        sublabel: "Nova velocidade, bem-estar integral e reconexão consigo mesmo.",
        tags: { nature: 3, privacy: 3, mountain: 2, beach: 2 }
      }
    ]
  },
  {
    id: "q4",
    step: "04",
    question: "COMO É SUA ROTINA?",
    subtitle: "A atmosfera que você deseja encontrar ao abrir as portas.",
    options: [
      {
        id: "familia",
        label: "FAMÍLIA",
        sublabel: "Espaços acolhedores para reunir gerações com conforto.",
        tags: { family: 3, privacy: 1 }
      },
      {
        id: "trabalho",
        label: "TRABALHO",
        sublabel: "Ambiente reservado para focar, criar e gerir negócios.",
        tags: { urban: 2, walkability: 2, privacy: 2 }
      },
      {
        id: "entretenimento",
        label: "ENTRETENIMENTO",
        sublabel: "Grandes áreas para receber convidados e celebrar a vida.",
        tags: { nightlife: 2, urban: 2, waterfront: 2, "panoramic-view": 2 }
      },
      {
        id: "tranquilidade",
        label: "TRANQUILIDADE",
        sublabel: "Silêncio absoluto, contemplação e ritmo despretensioso.",
        tags: { privacy: 3, nature: 2, mountain: 2 }
      }
    ]
  },
  {
    id: "q5",
    step: "05",
    question: "QUAL SUA PRIORIDADE?",
    subtitle: "O atributo que faz seus olhos brilharem em primeiro lugar.",
    options: [
      {
        id: "vista",
        label: "VISTA",
        sublabel: "Horizonte deslumbrante e paisagem infinita da janela.",
        tags: { "panoramic-view": 4, mountain: 2, waterfront: 2 }
      },
      {
        id: "espaco",
        label: "ESPAÇO",
        sublabel: "Metragens generosas, terrenos amplos e respiro vital.",
        tags: { privacy: 3, family: 2, nature: 1 }
      },
      {
        id: "localizacao",
        label: "LOCALIZAÇÃO",
        sublabel: "O endereço mais cobiçado, prestígio e proximidade seleta.",
        tags: { urban: 3, walkability: 2, beach: 2 }
      },
      {
        id: "arquitetura",
        label: "ARQUITETURA",
        sublabel: "Assinatura autoral, materiais nobres e design de exceção.",
        tags: { privacy: 2, "panoramic-view": 2, nature: 1 }
      },
      {
        id: "rentabilidade",
        label: "RENTABILIDADE",
        sublabel: "Potencial de locação de altíssimo padrão e preservação real.",
        tags: { investment: 4 }
      }
    ]
  },
  {
    id: "q6",
    step: "06",
    question: "FAIXA DE INVESTIMENTO",
    subtitle: "Parâmetro demonstrativo para refinar a curadoria da sua experiência.",
    options: [
      {
        id: "faixa-1",
        label: "ATÉ R$ 15 MILHÕES",
        sublabel: "Apartamentos singulares e residências de serra autorais.",
        priceMax: 15000000
      },
      {
        id: "faixa-2",
        label: "R$ 15M A R$ 25 MILHÕES",
        sublabel: "Coberturas panorâmicas, vilas náuticas e refúgios de montanha.",
        priceMin: 14000000,
        priceMax: 25000000
      },
      {
        id: "faixa-3",
        label: "R$ 25M A R$ 35 MILHÕES",
        sublabel: "Propriedades pé na areia e mansões icônicas em penhascos.",
        priceMin: 24000000,
        priceMax: 35000000
      },
      {
        id: "faixa-4",
        label: "ACIMA DE R$ 35 MILHÕES",
        sublabel: "Penínsulas particulares e propriedades verdadeiramente colecionáveis.",
        priceMin: 35000000
      }
    ]
  }
];
