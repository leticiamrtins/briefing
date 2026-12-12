/*
  PERGUNTAS DO BRIEFING LM STUDIO
  ================================
  Este é o único arquivo que você precisa mexer para trocar textos e perguntas.

  Regras simples para não quebrar o site:
  - Todo texto fica entre aspas duplas: "assim".
  - Cada item de uma lista termina com vírgula, menos o último (a vírgula no último também funciona).
  - Não apague chaves { }, colchetes [ ] nem dois-pontos.
  - Se o site mostrar "Não foi possível carregar as perguntas", desfaça a última alteração.

  Tipos de pergunta (campo "tipo"):
    "curto"  = texto de uma linha
    "longo"  = texto de várias linhas
    "uma"    = escolha uma opção
    "varias" = marque várias opções ("maximo": 3 limita quantas)
    "par"    = par de imagens do bloco E (com a opção "Nenhuma das duas")
    "aviso"  = só um texto, sem resposta

  Outros campos:
    "dica"            = texto pequeno embaixo da pergunta
    "opcoes"          = lista de opções. Uma opção chamada "Outros" abre um campo para a pessoa descrever.
                        Para amostra de cor, escreva { "texto": "Claro", "cor": "#d9bf99" }.
    "aparece_se"      = a pergunta só aparece conforme outra resposta.
                        Ex.: { "pergunta": "a8", "resposta": "Sim" }
                        ou com várias respostas possíveis: { "pergunta": "bn1", "resposta": ["Casa em construção", "Casa a construir em terreno"] }
    "so_no_caminho"   = a pergunta só aparece em um caminho. Ex.: "parcial"
    "id"              = código interno da resposta. Não repita nem troque depois que clientes já responderam.

  Para criar um caminho novo (por exemplo, projeto comercial): copie um item de "caminhos",
  troque "id", "nome" e "descricao", e liste os blocos. Blocos novos são criados em "blocos".
*/
window.BRIEFING = {

  whatsapp: "5598982596269",

  /* Endereço do "App da Web" da Planilha Google (termina em /exec). Vazio: o botão Enviar avisa que o envio não está configurado. */
  endereco_planilha: "https://script.google.com/macros/s/AKfycbzqrlkyfYR3nWyfHFwL0fztgTVWMMwXqQUZSFQGrmxbrpEzDLiJQfQ8vNAtEHY4FOCX/exec",

  caminhos: [
    { id: "parcial",  nome: "Reforma de ambientes específicos", descricao: "Quero reformar alguns cômodos.",
      blocos: ["A", "B_reforma", "C_reforma", "D", "E", "F", "G", "H", "I"] },
    { id: "completa", nome: "Reforma completa", descricao: "Quero reformar o imóvel todo.",
      blocos: ["A", "B_reforma", "C_reforma", "D", "E", "F", "G", "H", "I"] },
    { id: "novo",     nome: "Projeto novo", descricao: "Casa a construir, apartamento na planta ou imóvel recém-entregue.",
      blocos: ["A", "B_novo", "C_novo", "D", "E", "F", "G", "H", "I"] }
  ],

  blocos: {

    A: { titulo: "A / Quem mora e como vive", apoio: "Para dimensionar o projeto a partir da sua rotina real.", perguntas: [
      { id: "a1", tipo: "longo", pergunta: "Quem vai morar ou usar o espaço?", dica: "Adultos, crianças (com idade), idosos." },
      { id: "a2", tipo: "uma", pergunta: "Há animais de estimação?", opcoes: ["Nenhum", "Cachorro pequeno", "Cachorro grande", "Gato", "Outros"] },
      { id: "a3", tipo: "longo", pergunta: "Quem passa mais tempo em casa, e em que horários?" },
      { id: "a4", tipo: "uma", pergunta: "Alguém trabalha em casa?", opcoes: ["Nunca", "Às vezes", "Todos os dias"] },
      { id: "a5", tipo: "uma", pergunta: "Costumam receber visitas?", opcoes: ["Raramente", "Jantares pequenos", "Reuniões grandes"] },
      { id: "a5b", tipo: "curto", pergunta: "Quantas pessoas, em média, quando recebem?" },
      { id: "a6", tipo: "varias", pergunta: "Como é a relação com a cozinha?", opcoes: ["Uso pouco", "Uso diário", "Cozinho para receber", "Quero a cozinha integrada à sala", "Quero uma cozinha gourmet, com churrasqueira e espaço para receber"] },
      { id: "a7", tipo: "varias", pergunta: "Há atividades ou itens especiais?", opcoes: ["Academia", "Instrumentos musicais", "Leitura", "Plantas", "Coleções", "Home theater", "Outros"] },
      { id: "a8", tipo: "uma", pergunta: "Alguém tem necessidade de acessibilidade ou mobilidade reduzida?", opcoes: ["Não", "Sim"] },
      { id: "a8b", tipo: "curto", pergunta: "Se sim, conte um pouco mais.", aparece_se: { pergunta: "a8", resposta: "Sim" } },
      { id: "a9", tipo: "longo", pergunta: "Descreva um fim de semana ideal em casa." }
    ]},

    B_reforma: { titulo: "B / O imóvel hoje", apoio: "Para entender os limites, as dores e o que preservar.", perguntas: [
      { id: "br1", tipo: "uma", pergunta: "Tipo do imóvel", opcoes: ["Apartamento", "Casa", "Cobertura", "Outros"] },
      { id: "br2", tipo: "curto", pergunta: "Cidade e bairro" },
      { id: "br3", tipo: "curto", pergunta: "Metragem aproximada" },
      { id: "br4", tipo: "uma", pergunta: "Situação do imóvel", opcoes: ["Novo (primeiro uso)", "Usado"] },
      { id: "br4b", tipo: "uma", pergunta: "Por quanto tempo pretende morar nele?", opcoes: ["Menos de 5 anos", "5 a 10 anos", "Mais de 10 anos", "Indefinido"] },
      { id: "br5", tipo: "uma", pergunta: "Se for condomínio: há regras para obra (horários, taxas, exigências)?", opcoes: ["Sim", "Não", "Não sei"] },
      { id: "br6", tipo: "longo", pergunta: "O que mais incomoda hoje?" },
      { id: "br7", tipo: "longo", pergunta: "O que você mais gosta e quer manter?" },
      { id: "br8", tipo: "longo", pergunta: "Há algo que não pode mudar?", dica: "Estrutura, móveis herdados, peças de valor afetivo." },
      { id: "br9", tipo: "varias", pergunta: "Algum destes problemas existe hoje?", opcoes: ["Pouca luz natural", "Barulho", "Calor", "Umidade", "Nenhum"] }
    ]},

    C_reforma: { titulo: "C / Escopo e prioridades", apoio: "Para delimitar o trabalho e separar o essencial do desejável.", perguntas: [
      { id: "cr1", tipo: "uma", pergunta: "Que tipo de trabalho você precisa?", opcoes: ["Obra e interiores", "Só interiores (marcenaria e decoração)", "Só mobiliário e decoração"] },
      { id: "cr2", tipo: "varias", pergunta: "Quais ambientes entram no projeto?", opcoes: ["Sala de estar", "Sala de jantar", "Cozinha", "Área gourmet", "Varanda", "Quarto do casal", "Suíte", "Quarto de filhos", "Quarto de hóspedes", "Closet", "Banheiro", "Lavabo", "Lavanderia", "Home office", "Área de serviço", "Hall e circulação", "Área externa", "Outros"] },
      { id: "cr2b", tipo: "longo", pergunta: "Para cada ambiente marcado, o que você quer mudar?", so_no_caminho: "parcial" },
      { id: "cr3", tipo: "uma", pergunta: "Pretende mexer em paredes ou no layout?", opcoes: ["Sim", "Quero avaliar", "Não"] },
      { id: "cr4", tipo: "varias", pergunta: "Quais itens da obra estão previstos?", opcoes: ["Troca de piso", "Forro ou gesso", "Elétrica", "Hidráulica", "Esquadrias", "Ar-condicionado", "Automação", "Outros", "Não sei"] },
      { id: "cr5", tipo: "longo", pergunta: "Quais são os 3 ambientes mais importantes, em ordem?", so_no_caminho: "completa" },
      { id: "cr6", tipo: "longo", pergunta: "O que é essencial?" },
      { id: "cr6b", tipo: "longo", pergunta: "O que seria bom ter?" },
      { id: "cr6c", tipo: "longo", pergunta: "O que pode ficar para depois?" },
      { id: "cr7", tipo: "curto", pergunta: "Quando pretende começar e concluir?", dica: "Existe uma data-limite (mudança, evento, nascimento)?" },
      { id: "cr8", tipo: "uma", pergunta: "Vai morar no imóvel durante a obra?", opcoes: ["Sim", "Não", "Não sei"] }
    ]},

    B_novo: { titulo: "B / O terreno ou o imóvel", apoio: "Para entender o ponto de partida e quem já está envolvido.", perguntas: [
      { id: "bn1", tipo: "uma", pergunta: "Qual é a situação?", opcoes: ["Casa a construir em terreno", "Casa em construção", "Apartamento na planta", "Imóvel novo já entregue (só interiores)"] },
      { id: "bn2", tipo: "curto", pergunta: "Cidade e bairro" },
      { id: "bn2b", tipo: "uma", pergunta: "É condomínio fechado ou loteamento com regras próprias de construção?", opcoes: ["Sim", "Não", "Não sei"] },
      { id: "bn3", tipo: "curto", pergunta: "Dimensões aproximadas do terreno", aparece_se: { pergunta: "bn1", resposta: ["Casa a construir em terreno", "Casa em construção"] } },
      { id: "bn3b", tipo: "uma", pergunta: "Topografia", opcoes: ["Plano", "Aclive", "Declive", "Não sei"], aparece_se: { pergunta: "bn1", resposta: ["Casa a construir em terreno", "Casa em construção"] } },
      { id: "bn3c", tipo: "varias", pergunta: "Quais documentos você já tem?", opcoes: ["Matrícula", "Levantamento topográfico", "Sondagem", "Nenhum"], aparece_se: { pergunta: "bn1", resposta: ["Casa a construir em terreno", "Casa em construção"] } },
      { id: "bn4", tipo: "curto", pergunta: "Construtora e previsão de entrega", aparece_se: { pergunta: "bn1", resposta: "Apartamento na planta" } },
      { id: "bn4b", tipo: "uma", pergunta: "Você tem a planta e o memorial? A construtora permite alterar o layout?", opcoes: ["Tenho e permite alterar", "Tenho, mas não permite alterar", "Ainda não sei"], aparece_se: { pergunta: "bn1", resposta: "Apartamento na planta" } },
      { id: "bn5", tipo: "varias", pergunta: "Quem já está contratado?", opcoes: ["Construtora", "Engenheiro", "Projetista de estrutura", "Projetista de elétrica", "Projetista de hidráulica", "Ninguém ainda"] },
      { id: "bn6", tipo: "longo", pergunta: "O que vai mudar na vida de vocês nos próximos 10 anos?", dica: "Filhos, hóspedes, home office, pais morando junto, mudança de cidade." },
      { id: "bn7", tipo: "longo", pergunta: "Como é o entorno? Quais vistas quer aproveitar ou evitar? Há questões de privacidade ou barulho?" },
      { id: "bn8", tipo: "longo", pergunta: "Você conhece alguma restrição legal do lote ou do condomínio?", dica: "Recuos, altura máxima, taxa de ocupação. Se não souber, escreva \"não sei\"." },
      { id: "bn9", tipo: "longo", pergunta: "O que não pode faltar na casa nova?" }
    ]},

    C_novo: { titulo: "C / Programa de necessidades", apoio: "Para montar o programa do zero, por ordem de prioridade.", perguntas: [
      { id: "cn1", tipo: "uma", pergunta: "Que tipo de trabalho você procura?", opcoes: ["Arquitetura e interiores", "Só arquitetura", "Só interiores", "Acompanhamento de obra"] },
      { id: "cn2", tipo: "longo", pergunta: "Dormitórios: quantos, quantos com suíte, e quem usa cada um?", dica: "Casal, filhos, hóspedes, escritório." },
      { id: "cn3", tipo: "longo", pergunta: "Áreas sociais: sala de estar, jantar, TV, varanda.", dica: "A cozinha deve ser aberta, fechada ou integrada? Quer área gourmet?" },
      { id: "cn4", tipo: "varias", pergunta: "Serviço", opcoes: ["Lavanderia", "Despensa", "Depósito", "Dependência de serviço", "Não sei"] },
      { id: "cn5", tipo: "varias", pergunta: "Áreas externas", opcoes: ["Piscina", "Jardim", "Churrasqueira", "Espaço para pets", "Garagem"] },
      { id: "cn5b", tipo: "curto", pergunta: "Garagem: quantos carros?", aparece_se: { pergunta: "cn5", resposta: "Garagem" } },
      { id: "cn6", tipo: "varias", pergunta: "Ambientes especiais", opcoes: ["Home office", "Academia", "Cinema", "Adega", "Closet"] },
      { id: "cn7", tipo: "uma", pergunta: "Casa térrea ou sobrado?", opcoes: ["Térrea", "Sobrado", "Não sei"] },
      { id: "cn7b", tipo: "uma", pergunta: "Há restrição para escadas, hoje ou no futuro?", opcoes: ["Sim", "Não", "Não sei"] },
      { id: "cn8", tipo: "curto", pergunta: "Qual é a área total desejada, se você tiver uma ideia?" },
      { id: "cn9", tipo: "longo", pergunta: "Quais são os 3 ambientes mais importantes, em ordem?" },
      { id: "cn9b", tipo: "longo", pergunta: "O que é essencial?" },
      { id: "cn9c", tipo: "longo", pergunta: "O que seria bom ter?" },
      { id: "cn9d", tipo: "longo", pergunta: "O que pode ficar para uma etapa futura?" },
      { id: "cn10", tipo: "uma", pergunta: "Quer deixar prevista uma ampliação futura?", opcoes: ["Sim", "Não", "Não sei"] },
      { id: "cn11", tipo: "curto", pergunta: "Quando pretende iniciar a obra e quando gostaria de se mudar?", dica: "Existe uma data-limite?" }
    ]},

    D: { titulo: "D / Investimento", apoio: "Para alinhar o projeto ao que você pretende investir. Pode responder por aproximação.", perguntas: [
      { id: "d1", tipo: "curto", pergunta: "Qual valor total você pretende investir?", dica: "Conte obra, marcenaria, mobiliário e decoração. Não conte os honorários do projeto. Se ainda não souber, escreva \"não sei\"." },
      { id: "d2", tipo: "uma", pergunta: "Esse valor é fixo ou pode variar se o projeto justificar?", opcoes: ["Fixo", "Pode subir um pouco", "Não sei"] },
      { id: "d3", tipo: "uma", pergunta: "Como você pretende dividir o investimento?", opcoes: ["Só obra", "Obra e marcenaria", "Tudo junto, incluindo mobiliário e decoração"] },
      { id: "d4a", tipo: "varias", pergunta: "Onde você aceita investir mais?", dica: "Marque até 3.", maximo: 3, opcoes: ["Estrutura e instalações", "Marcenaria", "Revestimentos", "Mobiliário", "Iluminação", "Decoração"] },
      { id: "d4b", tipo: "varias", pergunta: "Onde você prefere economizar?", dica: "Marque até 3.", maximo: 3, opcoes: ["Estrutura e instalações", "Marcenaria", "Revestimentos", "Mobiliário", "Iluminação", "Decoração"] },
      { id: "d5", tipo: "longo", pergunta: "Há móveis ou objetos que serão reaproveitados? Quais?" },
      { id: "d6", tipo: "uma", pergunta: "Pretende fazer tudo de uma vez ou em etapas?", opcoes: ["Tudo de uma vez", "Em etapas", "Não sei"] }
    ]},

    /* Pares de imagens: em "imagem", coloque o caminho da foto (ex.: "imagens/par1-a.jpg").
       Enquanto estiver vazio (""), o quadro mostra o texto. */
    E: { titulo: "E / Estilo", apoio: "Escolha pela primeira impressão, sem pensar muito. Não há resposta certa.", perguntas: [
      { id: "e_p1", tipo: "par", pergunta: "Par 1: Ambiente claro ou Ambiente escuro", lados: [{ texto: "Ambiente claro", imagem: "" }, { texto: "Ambiente escuro", imagem: "" }] },
      { id: "e_p2", tipo: "par", pergunta: "Par 2: Superfícies lisas ou Superfícies com textura", lados: [{ texto: "Superfícies lisas", imagem: "" }, { texto: "Superfícies com textura", imagem: "" }] },
      { id: "e_p3", tipo: "par", pergunta: "Par 3: Linhas retas ou Formas curvas", lados: [{ texto: "Linhas retas", imagem: "" }, { texto: "Formas curvas", imagem: "" }] },
      { id: "e_p4", tipo: "par", pergunta: "Par 4: Poucos objetos ou Ambiente mais composto", lados: [{ texto: "Poucos objetos", imagem: "" }, { texto: "Ambiente mais composto", imagem: "" }] },
      { id: "e_p5", tipo: "par", pergunta: "Par 5: Madeira ou Pedra", lados: [{ texto: "Madeira", imagem: "" }, { texto: "Pedra", imagem: "" }] },
      { id: "e_p6", tipo: "par", pergunta: "Par 6: Tons quentes ou Tons frios", lados: [{ texto: "Tons quentes", imagem: "" }, { texto: "Tons frios", imagem: "" }] },
      { id: "e_p7", tipo: "par", pergunta: "Par 7: Contemporâneo ou Clássico", lados: [{ texto: "Contemporâneo", imagem: "" }, { texto: "Clássico", imagem: "" }] },
      { id: "e_p8", tipo: "par", pergunta: "Par 8: Natural e orgânico ou Industrial", lados: [{ texto: "Natural e orgânico", imagem: "" }, { texto: "Industrial", imagem: "" }] },
      { id: "e2", tipo: "varias", pergunta: "Quais palavras descrevem a sua casa ideal?", dica: "Escolha até 5.", maximo: 5, opcoes: ["Acolhedora", "Sofisticada", "Leve", "Aconchegante", "Ousada", "Atemporal", "Rústica", "Clean", "Elegante", "Descontraída", "Silenciosa", "Vibrante"] },
      { id: "e3", tipo: "uma", pergunta: "Se tivesse que escolher um estilo, qual seria?", opcoes: ["Contemporâneo", "Minimalista", "Clássico", "Industrial", "Orgânico", "Rústico", "Outros", "Não sei"] },
      { id: "e4", tipo: "longo", pergunta: "O que você não quer ver na sua casa?" }
    ]},

    F: { titulo: "F / Materiais e acabamentos", apoio: "As cores das amostras são ilustrativas. Servem só para indicar a direção.", perguntas: [
      { id: "f1", tipo: "uma", pergunta: "Tom de madeira", opcoes: [
        { texto: "Claro", cor: "#d9bf99" }, { texto: "Médio", cor: "#a9794c" }, { texto: "Escuro", cor: "#4a3123" },
        { texto: "Não gosto de madeira", cor: "#e2e2de" }, { texto: "Sem preferência", cor: "#efefec" }] },
      { id: "f2", tipo: "varias", pergunta: "Metais (torneiras, puxadores, acabamentos)", opcoes: [
        { texto: "Dourado ou champagne", cor: "#c9a96a" }, { texto: "Preto fosco", cor: "#222222" }, { texto: "Inox escovado", cor: "#b5b8ba" },
        { texto: "Cromado ou níquel", cor: "#d8dde0" }, { texto: "Bronze", cor: "#8a6a45" }, { texto: "Sem preferência", cor: "#efefec" }] },
      { id: "f3", tipo: "varias", pergunta: "Pisos", opcoes: ["Porcelanato", "Madeira", "Cimento queimado", "Pedra natural", "Vinílico", "Sem preferência"] },
      { id: "f4", tipo: "varias", pergunta: "Revestimentos de parede", opcoes: ["Pintura lisa", "Texturas", "Papel de parede", "Pedra", "Madeira", "Cerâmica", "Sem preferência"] },
      { id: "f5", tipo: "varias", pergunta: "Paleta de cores", opcoes: [
        { texto: "Neutros claros", cor: "#d9d4c8" }, { texto: "Neutros quentes", cor: "#c8b79e" }, { texto: "Tons terrosos", cor: "#a67c5b" },
        { texto: "Tons escuros", cor: "#3b3a38" }, { texto: "Cores vivas pontuais", cor: "#c0553a" }] },
      { id: "f6", tipo: "uma", pergunta: "Acabamento das superfícies", opcoes: ["Fosco", "Acetinado", "Brilhante", "Sem preferência"] },
      { id: "f7", tipo: "longo", pergunta: "Existe algum material de que você não gosta ou que não pode usar?", dica: "Alergia, manutenção, pets, crianças." },
      { id: "f8", tipo: "uma", pergunta: "Você prefere materiais de baixa manutenção, mesmo que o visual seja mais simples?", opcoes: ["Sim", "Depende", "Não"] }
    ]},

    G: { titulo: "G / Luz e atmosfera", apoio: "Para entender a sensação que a luz deve criar.", perguntas: [
      { id: "g1", tipo: "uma", pergunta: "Que cor de luz você prefere?", opcoes: ["Quente e aconchegante", "Neutra", "Fria", "Depende do ambiente", "Não sei"] },
      { id: "g2", tipo: "uma", pergunta: "Que tipo de iluminação mais agrada você?", opcoes: ["Luz indireta (sancas e fitas)", "Pontual (spots)", "Pendentes e luminárias decorativas", "Mistura", "Não sei"] },
      { id: "g3", tipo: "varias", pergunta: "Quais momentos precisam de luz própria?", opcoes: ["Jantar", "Cinema ou TV", "Leitura", "Trabalho", "Receber visitas", "Cozinhar", "Relaxar"] },
      { id: "g4", tipo: "uma", pergunta: "Quer controlar a intensidade da luz?", opcoes: ["Interruptor simples", "Dimmer", "Cenas ou automação", "Não sei"] },
      { id: "g5", tipo: "varias", pergunta: "Há algum desconforto com luz hoje?", opcoes: ["Ofuscamento na TV", "Luz forte à noite", "Claridade no quarto", "Quarto de bebê", "Nenhum"] },
      { id: "g6", tipo: "longo", pergunta: "Descreva a noite ideal em casa, pensando só na luz." }
    ]},

    H: { titulo: "H / Referências", apoio: "", perguntas: [
      { id: "h0", tipo: "aviso", texto: "Se tiver tempo, salve na pasta compartilhada do Instagram os ambientes que você ama. Se quiser, crie uma segunda pasta com o que você não gosta. Esta etapa é opcional, e você pode pular." }
    ]},

    I: { titulo: "I / Fechamento", apoio: "Falta pouco.", perguntas: [
      { id: "i1", tipo: "varias", pergunta: "O que você vai enviar pelo WhatsApp depois de responder?", dica: "As fotos e plantas seguem direto na conversa.", opcoes: ["Planta do imóvel", "Fotos dos ambientes", "Vídeo", "Documentos do terreno ou da unidade", "Nada por enquanto"] },
      { id: "i2", tipo: "uma", pergunta: "A planta tem medidas?", opcoes: ["Sim", "Não", "Não sei"] },
      { id: "i3", tipo: "longo", pergunta: "Há algo importante que não perguntamos?" },
      { id: "i4", tipo: "curto", pergunta: "Qual o melhor dia e horário para a reunião de alinhamento?" }
    ]}
  }
};
