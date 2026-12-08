/* Scripts do lançamento da AxiFit · Metodologia GeFit (Jornada da Conversão)
   Regras: sem preço por mensagem, sem "incluso", sem data de fim de lote, confirmação sempre como afirmação.
   Base: Central de Scripts da matriz (B.1, B.9, B.10, B.11, B.15, B.17 e Objeções), adaptada ao lançamento. */
const LOTE_FRASE={
  lote1:{curto:'Lote 1',chegou:'Você chegou ainda no Lote 1, a condição mais especial de todo o lançamento, e as vagas dele estão acabando.',dt:'ainda dá tempo de entrar no Lote 1 do lançamento'},
  lote2:{curto:'Lote 2',chegou:'Você chegou no Lote 2 do lançamento, e ainda dá tempo de garantir uma condição especial antes da inauguração.',dt:'ainda dá tempo de entrar no Lote 2 do lançamento'},
  inauguracao:{curto:'Lote de Inauguração',chegou:'Você chegou no Lote de Inauguração, a última chance de entrar com a condição do lançamento.',dt:'ainda dá tempo de entrar no Lote de Inauguração, a última chance do lançamento'}
};
/* Situações do lead. cad = segue a Cadência 10x15 (10 contatos em 15 dias). */
const TRILHAS=[
  {id:'anuncio',n:'Lead do anúncio ou da página',d:'Fez o cadastro pelo anúncio ou pela página do lançamento.',cad:true},
  {id:'indicado',n:'Indicado por um aluno',d:'Recebeu o convite de quem garantiu o anual e se cadastrou pelo link. Chega quente: é o lead mais fácil de converter, não pode esfriar.',cad:true},
  {id:'whatsapp',n:'Chamou direto no WhatsApp',d:'Mandou mensagem sem passar pela página. Registre em Novo lead.',cad:true},
  {id:'conversa',n:'Respondeu: levar para a ligação',d:'A pessoa respondeu. O objetivo agora é a ligação, não resolver tudo por mensagem.'},
  {id:'agenda',n:'Agendamento e confirmação',d:'Transformar a conversa em dia e hora marcados e garantir que a pessoa venha.'},
  {id:'reconexao',n:'Sumiu ou desconectado',d:'Parou de responder no meio da conversa, ficou sem continuidade ou é contato antigo.'},
  {id:'renovacao',n:'Renovação',d:'Aluno com plano vencido há pouco ou vencendo. Cadência de 7 dias, de 3 a 5 contatos. Nunca diga "seu plano está vencendo": fale dos próximos passos da jornada.'},
  {id:'objecoes',n:'Objeções',d:'Para usar na ligação ou na visita, só quando a pessoa levantar a objeção. Nunca antecipe uma objeção que ela não trouxe.'},
  {id:'indicacao',n:'Prêmio e indicação',d:'Scooter para quem garante o anual e cupom extra por amigo indicado.'},
  {id:'ligacao',n:'Roteiro da ligação',d:'Para o consultor seguir na ligação. Não é para enviar.'}
];
/* Cadência 10x15 do lançamento: dia contado a partir do primeiro contato. */
const CAD=[
  {p:1,d:0,obj:'Boas-vindas',canal:'Texto + áudio, e ligue em seguida'},
  {p:2,d:0,obj:'2ª tentativa no mesmo dia',canal:'Ligação + texto'},
  {p:3,d:2,obj:'Presença',canal:'Ligação + áudio'},
  {p:4,d:3,obj:'Conexão',canal:'Texto + áudio'},
  {p:5,d:5,obj:'Autoridade',canal:'Vídeo + texto'},
  {p:6,d:7,obj:'Compromisso',canal:'Ligação + texto'},
  {p:7,d:9,obj:'Reaproximação',canal:'Ligação + texto'},
  {p:8,d:11,obj:'Prova social',canal:'Vídeo + texto'},
  {p:9,d:13,obj:'Penúltima: dar espaço',canal:'Texto ou áudio'},
  {p:10,d:15,obj:'Última: porta aberta',canal:'Texto ou áudio'}
];
const IND=['indicado'],NAO_IND=['anuncio','whatsapp'];
const SCRIPTS=[
  /* ===== Cadência 10x15 (anúncio, indicado e WhatsApp) ===== */
  {id:'bv_anuncio',tr:'cad',p:1,so:['anuncio'],titulo:'Boas-vindas: cadastro pelo anúncio ou pela página',quando:'Em até 5 minutos depois que o lead chega.',tipo:'texto',
   t:'Oi, {Nome}! Aqui é {eu}, da AxiFit 😊 Que bom que você garantiu seu presente no lançamento da nova AxiFit! {chegou} Me conta uma coisa: hoje você já treina ou está querendo começar agora?'},
  {id:'bv_whats',tr:'cad',p:1,so:['whatsapp'],titulo:'Boas-vindas: chamou direto no WhatsApp',quando:'Assim que a pessoa chamar. Registre o lead em Novo lead.',tipo:'texto',
   t:'Oi, {Nome}! Aqui é {eu}, da AxiFit 😊 Que bom falar com você! Você chegou num momento muito especial: a AxiFit está de cara nova, com sala de bike, aulas novas e um novo jeito de acompanhar seu treino, e {dt}. Me conta, você já treina ou está pensando em começar agora?'},
  {id:'bv_indicado',tr:'cad',p:1,so:IND,titulo:'Boas-vindas: indicado por um aluno',quando:'Em até 5 minutos. O card mostra quem indicou.',tipo:'texto',
   t:'Oi, {Nome}! Aqui é {eu}, da AxiFit 😊 {Indicador} separou um presente pra você no lançamento da nova AxiFit, e eu fiquei responsável por te entregar. Me conta, você já treina ou está pensando em começar agora?'},
  {id:'bv_ind_atraso',tr:'cad',p:1,so:IND,novo:true,titulo:'Boas-vindas: indicado que se cadastrou há alguns dias e ainda não recebeu contato',quando:'Para os indicados que ficaram na fila. Mande hoje e siga a cadência a partir daqui.',tipo:'texto',
   t:'Oi, {Nome}! Aqui é {eu}, da AxiFit 😊 {Indicador} liberou um presente pra você no lançamento da nova AxiFit: um mapeamento completo da sua saúde e uma vaga reservada, e eu fiquei responsável por te entregar. O lançamento está bem movimentado e eu não queria que o seu ficasse pra trás. Me conta, você já treina ou está pensando em começar agora?'},
  {id:'bv_audio',tr:'cad',p:1,so:NAO_IND,novo:true,titulo:'Áudio junto com a boas-vindas',quando:'Mande logo depois do texto. Grave com energia, com suas palavras. Não repete as perguntas do texto.',tipo:'audio',
   t:'Oi, {Nome}, aqui é {eu}, da AxiFit! Só reforçando: parabéns pela decisão de se cuidar, e você chegou bem no lançamento da nova AxiFit. Separei um presente de boas-vindas pra você e quero te explicar rapidinho como funciona, por telefone, em 2 a 3 minutinhos. Consigo te ligar agora, ou prefere outro horário?'},
  {id:'bv_audio_ind',tr:'cad',p:1,so:IND,novo:true,titulo:'Áudio junto com a boas-vindas (indicado)',quando:'Mande logo depois do texto. Fale o nome de quem indicou.',tipo:'audio',
   t:'Oi, {Nome}, aqui é {eu}, da AxiFit! {Indicador} lembrou de você e liberou um presente no lançamento da nova AxiFit, e eu quero te entregar direitinho. Por mensagem fica muito picado, então te ligo rapidinho pra te explicar, são 2 minutinhos. Consigo agora, ou prefere outro horário?'},
  {id:'c2',tr:'cad',p:2,so:NAO_IND,novo:true,titulo:'Ligou e não atendeu (mesmo dia)',quando:'No fim da tarde do primeiro dia. Ligue antes; se não atender, mande.',tipo:'texto',
   t:'Oi, {Nome}! Fui eu que te liguei agorinha, aqui é {eu}, da AxiFit. Separei seu presente de boas-vindas do lançamento e quero te explicar rapidinho como funciona. Consigo falar com você agora, ou prefere que eu ligue em outro horário? São só 2 a 3 minutinhos.'},
  {id:'c2i',tr:'cad',p:2,so:IND,novo:true,titulo:'Ligou e não atendeu (mesmo dia, indicado)',quando:'No fim da tarde do primeiro dia. Ligue antes; se não atender, mande.',tipo:'texto',
   t:'Oi, {Nome}! Fui eu que te liguei agorinha, aqui é {eu}, da AxiFit. É sobre o presente que {Indicador} liberou pra você no lançamento. Consigo falar com você agora, ou prefere que eu ligue em outro horário? São só 2 minutinhos.'},
  {id:'c3l',tr:'cad',p:3,novo:true,titulo:'Abertura da ligação',quando:'Ligue primeiro. É o que você fala quando a pessoa atende.',tipo:'ligacao',
   t:'Oi, {Nome}! Aqui é {eu}, da AxiFit. Consegue falar 2 minutinhos comigo agora? Quero entender rapidinho o que te motivou a garantir seu presente no lançamento.'},
  {id:'c3a',tr:'cad',p:3,so:NAO_IND,novo:true,titulo:'Se não atender: áudio',quando:'Logo depois da ligação sem resposta.',tipo:'audio',
   t:'Oi, {Nome}! Imagino que a correria tenha tomado conta aí. Só não queria que você perdesse seu presente de boas-vindas do lançamento, é algo bem especial que separei pra você. Consigo te ligar rapidinho hoje, ou prefere amanhã? São só 2 a 3 minutos.'},
  {id:'c3ai',tr:'cad',p:3,so:IND,novo:true,titulo:'Se não atender: áudio (indicado)',quando:'Logo depois da ligação sem resposta.',tipo:'audio',
   t:'Oi, {Nome}! Imagino que a correria tenha tomado conta aí. Só não queria que você perdesse o presente que {Indicador} liberou pra você, ele está guardado aqui comigo. Consigo te ligar rapidinho hoje, ou prefere amanhã? São só 2 minutos.'},
  {id:'c4',tr:'cad',p:4,so:NAO_IND,novo:true,titulo:'Conexão',quando:'Ligue antes; se não atender, mande o texto e o áudio.',tipo:'texto',
   t:'Oi, {Nome}! Passando pra te lembrar que seu presente de boas-vindas continua reservado. Inclusive, muita gente que já garantiu o lugar no lançamento comentou que queria ter conhecido a nova AxiFit antes. Consigo te ligar rapidinho agora, ou prefere outro horário?'},
  {id:'c4i',tr:'cad',p:4,so:IND,novo:true,titulo:'Conexão (indicado)',quando:'Ligue antes; se não atender, mande o texto e o áudio.',tipo:'texto',
   t:'Oi, {Nome}! O presente que {Indicador} liberou pra você continua reservado aqui comigo. {Indicador} já garantiu o lugar no lançamento e lembrou de você, então eu quero muito te entregar. Consigo te ligar rapidinho agora, ou prefere outro horário?'},
  {id:'c4a',tr:'cad',p:4,novo:true,titulo:'Áudio da conexão',quando:'Junto com o texto. Não repete o texto: reforça e anuncia a ligação.',tipo:'audio',
   t:'Oi, {Nome}! Só reforçando: seu presente ainda está separado pra você. A nova AxiFit tem um jeito bem diferente de acompanhar o aluno, com o treino revisado a cada 21 dias, e acho que você vai se identificar bastante. Consigo te ligar agora, ou prefere outro horário? São só 2 minutinhos.'},
  {id:'c5',tr:'cad',p:5,novo:true,titulo:'Vídeo da nova AxiFit',quando:'Mande um vídeo curto, até 30 segundos: sala de bike, uma aula ou a estrutura nova. Depois, o texto.',tipo:'video',
   t:'Separei um vídeo rapidinho pra você ver como ficou a nova AxiFit por dentro, {Nome}. Acho que você vai gostar da sala de bike 😊 [envie o vídeo]'},
  {id:'c6l',tr:'cad',p:6,novo:true,titulo:'Ligação de compromisso',quando:'Ligue primeiro. É o que você fala quando a pessoa atende.',tipo:'ligacao',
   t:'Oi, {Nome}! Aqui é {eu} de novo, da AxiFit. Queria só confirmar uma coisa com você: cuidar da sua saúde e começar a treinar ainda é prioridade pra esse momento, ou mudou alguma coisa aí?'},
  {id:'c6',tr:'cad',p:6,novo:true,titulo:'Se não atender: uma pergunta só',quando:'Pergunta curta, fácil de responder.',tipo:'texto',
   t:'{Nome}, tentei te ligar agora. Me conta uma coisa só: começar a treinar ainda é prioridade pra você nesse momento, ou mudou alguma coisa aí?'},
  {id:'c7',tr:'cad',p:7,novo:true,titulo:'Reaproximação',quando:'Ligue antes; se não atender, mande.',tipo:'texto',
   t:'Oi, {Nome}! Algumas conversas acontecem exatamente no momento certo, por isso resolvi passar aqui de novo. As vagas do {lote} estão acabando e o seu presente ainda está reservado. Consigo te ligar rapidinho agora, ou prefere outro horário?'},
  {id:'c8',tr:'cad',p:8,novo:true,titulo:'Prova social',quando:'Vídeo de aluno, de aula cheia ou de um depoimento curto. Depois, o texto.',tipo:'video',
   t:'Separei mais um vídeo que acho que você vai gostar de ver, {Nome}. Muita gente que já garantiu o lugar no lançamento começou exatamente como você: com uma dúvida e uma mensagem. [envie o vídeo]'},
  {id:'c9',tr:'cad',p:9,so:NAO_IND,novo:true,titulo:'Penúltima mensagem: dar espaço',quando:'Só se a pessoa não respondeu a nenhum contato.',tipo:'texto',
   t:'Oi, {Nome}. Percebi que a rotina está bem corrida pra você conversar comigo agora, e tudo bem, eu não quero ser mais uma cobrança no seu dia. A partir de agora vou dar mais espaço, mas o seu presente de boas-vindas continua reservado.'},
  {id:'c9i',tr:'cad',p:9,so:IND,novo:true,titulo:'Penúltima mensagem: dar espaço (indicado)',quando:'Só se a pessoa não respondeu a nenhum contato.',tipo:'texto',
   t:'Oi, {Nome}. Percebi que a rotina está bem corrida pra você conversar comigo agora, e tudo bem, eu não quero ser mais uma cobrança no seu dia. A partir de agora vou dar mais espaço, mas o presente que {Indicador} liberou pra você continua reservado.'},
  {id:'c10',tr:'cad',p:10,novo:true,titulo:'Última mensagem: porta aberta',quando:'Sem resposta depois disso, mova para Perdido (não respondeu). Depois de 30 dias, a pessoa pode entrar na Reconexão.',tipo:'texto',
   t:'Oi, {Nome}. Como a gente não conseguiu se falar, entendo que agora não é prioridade pra você, e tudo bem. O importante é que eu não vou desistir de você: quando fizer sentido, é só me chamar que eu vou estar aqui pra te ajudar.'},

  /* ===== Respondeu: levar para a ligação ===== */
  {id:'resp',tr:'conversa',titulo:'Acolher e puxar para a ligação',quando:'Assim que a pessoa responder. Troque o trecho entre colchetes pelo que ela contou.',tipo:'texto',
   t:'Que legal, {Nome}! [acolha o que a pessoa disse, ex.: "voltar é sempre o passo mais difícil, e você já deu"]. Separei um presente de boas-vindas pra você e quero te explicar rapidinho como funciona o lançamento, porque tem detalhe que muda bastante pro seu caso. Consigo te ligar agora, em 2 minutinhos, ou prefere outro horário?'},
  {id:'audio',tr:'conversa',titulo:'Áudio (junto com a mensagem acima)',quando:'Grave com energia, como se falasse só com essa pessoa. Não leia.',tipo:'audio',
   t:'Oi, {Nome}, aqui é {eu}, da AxiFit! Fico muito feliz que você chegou bem no lançamento da nova AxiFit. Separei pra você um presente, um mapeamento completo da sua saúde, e quero te contar rapidinho o que mudou aqui dentro: sala de bike, aulas novas e um acompanhamento que revisa o seu treino a cada 21 dias. Por mensagem fica muito picado, então te ligo em 2 minutinhos. Consigo agora, ou prefere outro horário?'},
  {id:'pede_audio',tr:'conversa',novo:true,titulo:'A pessoa não quer ligação: pedir um áudio',quando:'Última alternativa antes de insistir na ligação.',tipo:'texto',
   t:'Sem problema, {Nome}! Então me manda um áudio contando um pouquinho da sua história: se já treinou, o que já tentou antes e o que você quer mudar hoje. Assim eu já separo o que faz mais sentido pra você e te retorno rapidinho.'},
  {id:'agenda',tr:'conversa',titulo:'Sem resposta à ligação ou quer resolver por mensagem',quando:'Quando não atendeu ou pediu para falar por mensagem. Nunca mande preço.',tipo:'texto',
   t:'{Nome}, aqui no lançamento a gente está atendendo só com horário marcado, porque as vagas do {lote} são limitadas e quero garantir a sua com calma, sem você chegar e ter que esperar. Me fala o melhor período pra eu te ligar rapidinho e já deixar sua visita reservada: manhã, tarde ou noite?'},

  /* ===== Agendamento e confirmação ===== */
  {id:'reserva',tr:'agenda',titulo:'A pessoa disse "vou passar aí" (transformar em dia e hora)',quando:'"Vou passar aí" não é agendamento. Marque dia e hora.',tipo:'texto',
   t:'Que ótimo, {Nome}! Como é lançamento, a gente está atendendo com horário marcado: agendando, eu já reservo a sua condição, e mesmo que o {lote} acabe antes de você chegar, ela fica garantida pra você. Consegue vir hoje? Fica melhor de manhã ou à tarde?'},
  {id:'confirma_vespera',tr:'agenda',novo:true,titulo:'Confirmação na véspera (afirmação)',quando:'Na véspera, para visitas de manhã cedo ou marcadas com mais de um dia de antecedência.',tipo:'texto',
   t:'Oi, {Nome}! Amanhã às [horário] a gente te espera aqui na AxiFit. Já deixei reservado o seu horário e o seu presente. Qualquer coisa, me chama aqui. Até amanhã!'},
  {id:'confirma',tr:'agenda',titulo:'Confirmação no dia (afirmação, nunca pergunta)',quando:'No dia da visita. Se for de manhã cedo, mande na véspera.',tipo:'texto',
   t:'Oi, {Nome}! Passando pra lembrar que hoje às [horário] a gente te espera aqui na AxiFit. Já deixei tudo separado pra te mostrar a sala de bike e o seu presente. Chega uns minutinhos antes pra gente tomar um café. Qualquer coisa, me chama aqui. Até já!'},
  {id:'faltou',tr:'agenda',lacuna:true,titulo:'Faltou na visita',quando:'Ligue no mesmo dia, sem cobrar, e remarque dia e hora. O texto padrão desta situação ainda está sendo definido pela direção.',tipo:'roteiro',
   t:'Ligue no mesmo dia. Mostre que ficou preocupado e não que ficou chateado. Não pergunte "por que você não veio?". Ofereça duas opções de dia e hora para remarcar e registre o novo agendamento no Hub.'},

  /* ===== Sumiu ou desconectado ===== */
  {id:'reconexao',tr:'reconexao',titulo:'Contato que ficou sem resposta ou sem continuidade (pente fino)',quando:'No pente fino: a pessoa está no WhatsApp, mas ninguém deu continuidade. Mande em áudio, com energia. Se outra pessoa atendeu antes, cite o nome dela.',tipo:'audio',
   t:'Oi, {Nome}, tudo bem? Aqui é {eu}, da AxiFit. [Se outra pessoa atendeu antes: "Você estava falando com a (nome) aqui antes."] A gente não conseguiu dar continuidade e o {lote} já está acabando. Consegue falar rapidinho comigo, pra eu te explicar e você não perder a campanha do lançamento?'},
  {id:'sumiu',tr:'reconexao',novo:true,titulo:'Conversou e parou de responder',quando:'Um ou dois dias depois que a conversa parou.',tipo:'texto',
   t:'Oi, {Nome}, tudo bem? Vi que a gente começou a conversar, mas talvez a rotina tenha apertado aí. Queria te avisar que o seu presente de boas-vindas do lançamento ainda está reservado.'},
  {id:'sumiu2',tr:'reconexao',novo:true,titulo:'Conversou e parou de responder (segunda mensagem)',quando:'Se não respondeu a mensagem acima. Já ofereça duas opções.',tipo:'texto',
   t:'Oi, {Nome}! Consegui manter aqui o seu presente de boas-vindas, o mapeamento completo da sua saúde. Te explico rapidinho como funciona e já reservo o seu horário. Consigo um encaixe amanhã ou depois, qual fica melhor pra você?'},
  {id:'fimdia',tr:'reconexao',titulo:'Fim do dia: quem não respondeu',quando:'Antes de ir embora, para cada contato do dia que não respondeu. Deixe sempre uma pergunta.',tipo:'audio',
   t:'Oi, {Nome}, aqui é {eu}, da AxiFit! Tentei falar com você de novo. De qualquer forma, eu deixei reservado pra você aqui, porque as vagas do {lote} estão acabando. Assim que puder, me responde aqui que eu te explico rapidinho, tá bom?'},
  {id:'desc1',tr:'reconexao',novo:true,titulo:'Contato antigo, desconectado há mais de 30 dias: dia 1',quando:'Nunca "seja bem-vindo". Mensagem curta, para chamar atenção.',tipo:'texto',
   t:'Nossa conversa ficou pela metade e resolvi aparecer de novo, {Nome}.'},
  {id:'desc2',tr:'reconexao',novo:true,titulo:'Contato antigo: dia 2',quando:'Se não respondeu ao dia 1.',tipo:'texto',
   t:'Seu presente de boas-vindas continua reservado, {Nome}.'},
  {id:'desc4',tr:'reconexao',novo:true,titulo:'Contato antigo: dia 4 (convite para a ligação)',quando:'Se não respondeu ao dia 2. Sem resposta, use a penúltima e a última da cadência e dê uma pausa de 30 dias.',tipo:'texto',
   t:'Tenho a impressão que você vai gostar de uma novidade que a gente preparou aqui na AxiFit, {Nome}. Consigo te ligar amanhã rapidinho pra te contar, ou prefere outro horário? São só 2 a 3 minutinhos.'},

  /* ===== Renovação (cadência de 7 dias, 3 a 5 contatos) ===== */
  {id:'ren_venc',tr:'renovacao',novo:true,titulo:'Plano encerrou há pouco (vencido no mês passado ou neste mês)',quando:'Primeiro contato. Ligue antes; se não atender, mande.',tipo:'texto',
   t:'Oi, {Nome}! Aqui é {eu}, da AxiFit. Vi que o seu plano encerrou há pouco e, com o lançamento da nova AxiFit, eu não queria que você ficasse de fora: tem muita novidade aqui dentro pra quem já é da casa. Consigo te ligar rapidinho hoje ou amanhã pra te contar?'},
  {id:'ren1',tr:'renovacao',novo:true,titulo:'Plano vencendo: dia 1',quando:'Para quem vence nas próximas semanas. Nunca "seu plano está vencendo".',tipo:'texto',
   t:'Estava olhando a sua jornada por aqui, {Nome}, e com o lançamento da nova AxiFit acho que vale muito a pena a gente conversar sobre os próximos passos do seu treino.'},
  {id:'ren2',tr:'renovacao',novo:true,titulo:'Plano vencendo: dia 3',quando:'Antecipe valor, sem falar de preço.',tipo:'texto',
   t:'Tenho algumas ideias que fazem bastante sentido pro momento que você está vivendo agora, {Nome}, e o lançamento trouxe novidades que eu quero te mostrar antes de mais nada. Consigo te ligar rapidinho hoje ou amanhã?'},
  {id:'ren3',tr:'renovacao',novo:true,titulo:'Plano vencendo: dia 5',quando:'Reforço de continuidade.',tipo:'texto',
   t:'Vou reservar uns minutinhos pra gente alinhar a continuidade do seu projeto, {Nome}. Consigo te encontrar essa semana, antes ou depois do seu treino.'},
  {id:'ren4',tr:'renovacao',novo:true,titulo:'Plano vencendo: dia 7 (convite presencial)',quando:'Convite assertivo. Marque a matrícula agendada no Hub.',tipo:'texto',
   t:'Vamos tomar um café antes do seu próximo treino, {Nome}? Essa conversa merece acontecer pessoalmente. Te espero [dia], às [horário].'},

  /* ===== Objeções (AQÚI: Acolher, Qualificar, Única coisa, Incentivar) ===== */
  {id:'ob_preco',tr:'objecoes',novo:true,titulo:'"Quanto custa?" ou insiste no preço por mensagem',quando:'Nunca mande o valor por mensagem. Responda com segurança e leve para a ligação.',tipo:'texto',
   t:'{Nome}, eu entendo que você quer saber o valor, e eu vou te ajudar. No lançamento cada lote tem uma condição diferente, e aqui dentro tem projetos bem diferentes, então eu preciso entender o seu caso pra te indicar o certo, e não te mandar uma tabela que não diz nada. São 2 minutinhos por telefone, e eu ainda tenho um presente de boas-vindas pra te entregar. Consigo te ligar agora, ou prefere outro horário?'},
  {id:'ob_pensar',tr:'objecoes',novo:true,titulo:'"Vou pensar"',quando:'Na ligação ou na visita.',tipo:'aqui',
   t:'Acolher: Perfeito, é natural querer pensar antes de decidir algo importante.\nQualificar: O que você sente que ainda precisa avaliar antes de decidir? (se ficar vago) Pensando na sua decisão, o que pesa mais: o tempo, o jeito que a gente acompanha o treino aqui, ou o investimento? (confirme) Se não fosse por isso, você garantiria hoje?\nÚnica coisa: Isso é bem comum, e dá pra resolver isso juntos. (conecte com o que a pessoa disse: tempo, mostre como o treino cabe na rotina; acompanhamento, reforce a revisão a cada 21 dias; investimento, fale do valor do acompanhamento, nunca de desconto)\nIncentivar: Eu consigo segurar a sua condição do {lote} só enquanto o lote estiver aberto. Vamos resolver isso agora e já deixar o seu lugar garantido?'},
  {id:'ob_conjuge',tr:'objecoes',novo:true,titulo:'"Preciso falar com meu marido / minha esposa"',quando:'Na ligação ou na visita.',tipo:'aqui',
   t:'Acolher: Perfeito, é importante decidir isso junto com quem divide a vida com você.\nQualificar: Quando você for explicar pra ele (ou pra ela), qual ponto você acha que vai fazer mais sentido? (confirme) Se ele (ou ela) topar, você começaria com a gente?\nÚnica coisa: Isso mostra que você já está levando essa decisão a sério. Vou deixar tudo bem claro pra facilitar essa conversa em casa. E se ele (ou ela) também quiser treinar, os dois podem aproveitar o lançamento.\nIncentivar: Que tal vocês virem juntos conhecer? Deixo reservado um horário pra vocês dois: amanhã ou depois, qual fica melhor?'},
  {id:'ob_tempo',tr:'objecoes',novo:true,titulo:'"Estou sem tempo"',quando:'Na ligação ou na visita.',tipo:'aqui',
   t:'Acolher: Percebi que a sua rotina anda bem corrida.\nQualificar: Me conta um pouco dos horários que você tem livres, mesmo que sejam só alguns minutinhos por dia? (confirme) Se o treino coubesse exatamente nesse espaço, isso resolveria?\nÚnica coisa: Essa é a realidade de quase todo mundo hoje, e é por isso que o treino aqui é montado pra caber na sua rotina, e não o contrário.\nIncentivar: Vou te mostrar como isso cabe na sua semana sem pesar. Consigo um horário rápido amanhã à noite ou no horário do almoço, qual funciona melhor?'},
  {id:'ob_mes',tr:'objecoes',novo:true,titulo:'"Vou começar mês que vem" ou "depois das festas"',quando:'Na ligação ou na visita.',tipo:'aqui',
   t:'Acolher: Faz sentido querer se planejar antes de começar.\nQualificar: Se você começasse agora, o que mudaria na sua rotina? (se ficar vago) É mais questão de tempo, de organização financeira, ou de sentir que ainda não é a hora? (confirme) Se isso já estivesse resolvido, você começaria hoje?\nÚnica coisa: Muitas vezes começar agora é exatamente o que cria o ritmo que falta pra dar certo depois. E a condição do lançamento não volta depois que os lotes acabam.\nIncentivar: Vamos garantir a sua condição do {lote} agora, e você começa no seu ritmo. Topa?'},
  {id:'ob_cartao',tr:'objecoes',novo:true,titulo:'"Preciso organizar minhas finanças" ou "estou sem limite no cartão"',quando:'Na ligação ou na visita. Pergunte antes de oferecer qualquer forma de pagamento.',tipo:'aqui',
   t:'Acolher: Entendo, essa é uma preocupação válida e importante.\nQualificar: Hoje, o que mais pesa quando você pensa nisso: o valor total, a forma de pagamento, ou o momento do mês? (confirme) Se a forma de pagamento coubesse direitinho, isso resolveria?\nÚnica coisa: Faz todo sentido cuidar disso com atenção, e é por isso que muita gente prefere o anual, que acaba sendo o melhor custo-benefício ao longo do tempo. Vamos ver juntos o que cabe certo pra você.\nIncentivar: Vou te mostrar as opções que cabem no seu momento. Consigo um horário rápido amanhã ou depois pra vermos isso juntos?'},

  /* ===== Prêmio e indicação ===== */
  {id:'premio',tr:'indicacao',titulo:'Scooter e amigos (para quem já está conversando)',quando:'Depois da conversa iniciada, para levar à visita. Troque as opções de horário.',tipo:'texto',
   t:'Ah, {Nome}, uma coisa que eu não quero que você perca: quem garante o plano anual no lançamento concorre a uma scooter elétrica 🛵 E cada amigo que você trouxer, e que também garantir o anual, vale mais um cupom pra você. Te explico tudo na visita. Fica melhor pra você vir [opção 1] ou [opção 2]?'},
  {id:'ind_balcao',tr:'indicacao',titulo:'Pedir indicação no balcão, logo depois da compra',quando:'Na hora da matrícula. Peça para a pessoa abrir o link e mandar ali mesmo.',tipo:'roteiro',
   t:'"Abre o seu link agora e manda para até 5 amigos que ainda não treinam aqui. Eles ganham um presente especial e uma vaga reservada, e cada um que garantir o anual vale mais um cupom pra você concorrer à scooter."'},
  {id:'ind_pos',tr:'indicacao',novo:true,titulo:'Lembrete de indicação no dia seguinte à compra',quando:'Para quem comprou e ainda não mandou o link para os amigos.',tipo:'texto',
   t:'Oi, {Nome}! Que alegria ter você com a gente na nova AxiFit 🎉 Lembra do seu link de indicação? Cada amigo que garantir o anual vale mais um cupom pra você concorrer à scooter. Pensa em quem você gostaria de trazer junto e manda o convite hoje, que as vagas do {lote} estão acabando.'},

  /* ===== Roteiro da ligação ===== */
  {id:'ligacao',tr:'ligacao',titulo:'Conectar, qualificar, pré-ancorar e agendar',quando:'Uso do consultor, não é para enviar.',tipo:'roteiro',
   t:'1. Conectar: agradeça e retome o que a pessoa contou na mensagem. Sorria, fale o nome dela.\n2. Qualificar: entenda o momento ("se você pudesse mudar uma coisa no seu corpo ou na sua saúde, com uma varinha mágica, o que seria?"). Aprofunde cada resposta, não mude de assunto.\n3. Pré-ancorar: conte as novidades (sala de bike, aulas novas, revisão de treino a cada 21 dias, avaliações tecnológicas) e que o lançamento tem uma condição especial por lote. Sem falar preço.\n4. Agendar: "Vou te reservar um horário pra você vir conhecer e a gente já organiza tudo. Fica melhor de manhã ou à tarde?"\n5. Registre a tentativa no Hub e marque o agendamento.'}
];
const TIPO_NOME={texto:'Texto',audio:'Áudio',ligacao:'Ligação',video:'Vídeo',roteiro:'Roteiro',aqui:'AQÚI'};
function scriptTexto(s,ctx){
  const lt=LOTE_FRASE[(ctx&&ctx.lote)||'lote1']||LOTE_FRASE.lote1;
  const nome=(ctx&&ctx.nome)||'[Nome]',eu=(ctx&&ctx.eu)||'[seu nome]',ind=(ctx&&ctx.indicador)||'[quem indicou]';
  return s.t.replace(/\{Nome\}/g,nome).replace(/\{eu\}/g,eu).replace(/\{Indicador\}/g,ind).replace(/\{chegou\}/g,lt.chegou).replace(/\{dt\}/g,lt.dt).replace(/\{lote\}/g,lt.curto);
}
/* Scripts de uma situação. Para as trilhas de cadência, passo opcional. */
function scriptsDaTrilha(tr,passo){
  const t=TRILHAS.find(x=>x.id===tr);
  if(t&&t.cad)return SCRIPTS.filter(s=>s.tr==='cad'&&(!s.so||s.so.includes(tr))&&(passo==null||s.p===passo));
  return SCRIPTS.filter(s=>s.tr===tr);
}
function origemDoLead(l){return l.indicado_por_codigo||l.origem==='indicacao'?'indicado':(l.origem==='whatsapp'?'whatsapp':'anuncio')}
/* Sugestão de situação e passo para o lead, a partir do funil, da etapa e das tentativas registradas. */
function situacaoDoLead(l,etapa,tent){
  const n=(tent||[]).length;
  const f=typeof funilDe==='function'?funilDe(l):'leads';
  if(f==='renovacao')return {tr:'renovacao'};
  if(etapa==='agendado')return {tr:'agenda'};
  if(etapa==='atendimento')return {tr:'conversa'};
  if(etapa==='fechado'||etapa==='ganho')return {tr:'indicacao'};
  if(f&&f!=='leads'&&(etapa==='lista'||etapa==='tentativa'))return {tr:'reconexao'};
  if(etapa==='novo'||etapa==='boas_vindas'||etapa==='lista'||etapa==='tentativa'){
    const p=Math.min(n+1,10),pr=CAD[p-1],ini=n?new Date(tent[0].em):new Date();
    const dia=Math.max(0,Math.floor((Date.now()-ini.getTime())/864e5));
    return {tr:origemDoLead(l),passo:p,dia,diaPlano:pr.d};
  }
  return {tr:'reconexao'};
}
/* Data sugerida para o próximo contato da cadência, contando o contato que está sendo registrado agora. */
function proximoDaCadencia(l,tent){
  const n=(tent||[]).length+1;if(n>=10)return null;
  const ini=(tent&&tent.length)?new Date(tent[0].em):new Date(),pr=CAD[n];
  const d=new Date(ini);d.setDate(d.getDate()+pr.d);
  const amanha=new Date();amanha.setDate(amanha.getDate()+(pr.d===0?0:1));
  if(d<amanha)d.setTime(amanha.getTime());
  if(d.getDay()===0)d.setDate(d.getDate()+1);
  if(pr.d===0)d.setHours(Math.min(Math.max(new Date().getHours()+3,16),20),0,0,0);else d.setHours(10,0,0,0);
  return d;
}
/* Compatibilidade: scripts sugeridos para o lead na etapa. */
function scriptsDoLead(l,etapa){const s=situacaoDoLead(l,etapa,(l&&l.tentativas)||[]);return scriptsDaTrilha(s.tr,s.passo)}
