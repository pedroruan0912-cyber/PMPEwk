// Redações-modelo: cada uma com exatamente 20 linhas no mapa 4-6-6-4.
// Marcações: {t}tese{/} · {r}repertório{/} · {p}proposta{/}. Conectivos são destacados automaticamente.
const MODELOS = [
{
  id:'m1', curto:'Segurança pública',
  tema:'Os desafios da segurança pública no Brasil contemporâneo',
  tipo:'Tema de "desafios" → dois obstáculos',
  p:[
    [
      '{r}Segundo o filósofo Thomas Hobbes, o Estado existe para garantir a',
      'segurança e evitar a "guerra de todos contra todos"{/}. No entanto, os',
      'altos índices de violência no Brasil mostram que essa função não se',
      'cumpre, {t}sobretudo devido à impunidade e à desigualdade social{/}.'
    ],[
      'Em primeiro lugar, a sensação de impunidade estimula novos crimes.',
      '{r}De acordo com o jurista Cesare Beccaria, em "Dos Delitos e das Penas",',
      'a certeza da punição é mais eficaz do que a severidade da pena{/}. Sob',
      'essa ótica, quando inquéritos não são concluídos e processos duram',
      'anos, o infrator acredita que não será punido, o que favorece a',
      'reincidência e enfraquece a confiança da população nas instituições.'
    ],[
      'Além disso, a desigualdade social amplia a vulnerabilidade dos',
      'jovens das periferias. {r}Conforme o Atlas da Violência, do Ipea, os jovens',
      'negros são as principais vítimas de homicídio no país{/}. Nesse contexto,',
      'a falta de escola de qualidade, emprego e lazer deixa essa parcela da',
      'população exposta ao aliciamento do tráfico, de modo que a criminalidade',
      'se renova a cada geração nas comunidades carentes.'
    ],[
      'Portanto, é preciso enfrentar os desafios da segurança pública. Para',
      'isso, {p}o Governo Federal deve integrar as polícias pelo Sistema Único de',
      'Segurança Pública e ampliar programas sociais nas periferias, a fim de',
      'reduzir a impunidade e proteger os jovens{/}.'
    ]
  ],
  notas:[
    'Repertório de abertura (Hobbes) ligado ao papel do Estado, e não solto.',
    'A tese anuncia os dois argumentos na ordem dos parágrafos: impunidade (D1) e desigualdade (D2).',
    'Cada desenvolvimento tem tópico frasal, repertório, explicação e consequência.',
    'A conclusão retoma o tema e traz agente, ação, meio e finalidade.'
  ]
},
{
  id:'m2', curto:'Violência contra a mulher',
  tema:'Os desafios para combater a violência contra a mulher no Brasil',
  tipo:'Tema de "desafios" → duas causas',
  p:[
    [
      '{r}A Lei Maria da Penha, de 2006, criou mecanismos para coibir a',
      'violência doméstica e familiar contra a mulher{/}. Entretanto, os casos',
      'de agressão e feminicídio ainda são frequentes no Brasil, {t}sobretudo',
      'devido à cultura machista e à fragilidade da rede de proteção{/}.'
    ],[
      'Em primeiro lugar, a cultura machista naturaliza a violência.',
      '{r}Segundo a filósofa Simone de Beauvoir, "ninguém nasce mulher: torna-se',
      'mulher"{/}, ou seja, os papéis de gênero são construídos pela sociedade.',
      'Nesse sentido, a ideia de que o homem tem posse sobre a companheira,',
      'transmitida por gerações, faz com que agressões sejam vistas como',
      'assunto privado, o que dificulta a denúncia e perpetua o ciclo.'
    ],[
      'Além disso, a rede de proteção às vítimas ainda é insuficiente.',
      '{r}Embora a lei preveja medidas protetivas de urgência{/}, muitas cidades não',
      'têm delegacias especializadas nem abrigos para acolhê-las. Assim, a mulher',
      'que depende financeiramente do agressor teme denunciar, pois não sabe para',
      'onde ir, de modo que permanece em risco e, em muitos casos, torna-se mais',
      'uma vítima de feminicídio.'
    ],[
      'Portanto, é urgente combater a violência contra a mulher. Para',
      'isso, {p}o Ministério da Educação deve incluir a igualdade de gênero nos',
      'currículos, e os estados devem ampliar delegacias e abrigos, com verbas',
      'federais, a fim de garantir a proteção prevista na Lei Maria da Penha{/}.'
    ]
  ],
  notas:[
    'Abre com a lei mais importante do tema, citando o ano.',
    'D1 trata da causa cultural com repertório filosófico; D2 trata da causa estrutural com a própria lei.',
    '"Embora" + subjuntivo ("preveja") e "têm" no plural: atenção ao critério 4.',
    'A conclusão tem dois agentes, cada um ligado a um desenvolvimento, e retoma a lei da introdução.'
  ]
},
{
  id:'m3', curto:'Crimes cibernéticos',
  tema:'Caminhos para combater os crimes cibernéticos no Brasil',
  tipo:'Tema de "caminhos" → duas causas + solução na conclusão',
  p:[
    [
      '{r}O Pix, criado pelo Banco Central em 2020, tornou os pagamentos',
      'instantâneos{/} e facilitou a vida dos brasileiros. No entanto, essa',
      'agilidade também favoreceu o avanço dos crimes cibernéticos, {t}que',
      'persistem devido à falta de educação digital e ao anonimato virtual{/}.'
    ],[
      'Em primeiro lugar, grande parte da população não sabe se proteger',
      'no ambiente virtual. {r}O Marco Civil da Internet prevê que a educação inclua',
      'a capacitação para o uso seguro da rede{/}, mas essa orientação raramente',
      'chega às famílias. Nesse sentido, golpes como o do falso parente exploram',
      'a confiança e a pressa das vítimas, sobretudo dos idosos, que acabam',
      'perdendo economias de toda uma vida.'
    ],[
      'Além disso, a sensação de anonimato estimula os criminosos. {r}De',
      'acordo com o sociólogo Zygmunt Bauman, as relações na modernidade',
      'líquida são frágeis e distantes{/}, o que facilita enganar estranhos.',
      'Sob essa ótica, o golpista age de outro estado ou país, usa contas',
      'de terceiros e acredita que não será identificado, de modo que a',
      'investigação se torna lenta e muitas vítimas desistem de denunciar.'
    ],[
      'Portanto, é necessário enfrentar os crimes cibernéticos. Para isso,',
      '{p}o Governo Federal deve promover campanhas de educação digital, em',
      'parceria com bancos e escolas, e ampliar delegacias especializadas,',
      'a fim de proteger os cidadãos e punir os autores desses golpes{/}.'
    ]
  ],
  notas:[
    'Abertura com fato concreto e atual (o Pix) que leva ao problema.',
    'Tese com duas causas claras: falta de educação digital (D1) e anonimato (D2).',
    'O D1 usa o Marco Civil da Internet, que prevê educação para o uso seguro da rede, e um exemplo do cotidiano; o D2 usa um sociólogo.',
    'A proposta responde às duas causas: educação digital e investigação especializada.'
  ]
},
{
  id:'m4', curto:'Polícia comunitária',
  tema:'A importância da aproximação entre a polícia e a comunidade',
  tipo:'Tema de "importância" → dois benefícios',
  p:[
    [
      '{r}Em 1829, o britânico Robert Peel afirmou que "a polícia é o público',
      'e o público é a polícia"{/}, ideia que inspira o policiamento comunitário.',
      'Essa aproximação é essencial no Brasil, {t}sobretudo por fortalecer a',
      'confiança da população e por tornar a prevenção do crime mais eficaz{/}.'
    ],[
      'Em primeiro lugar, a proximidade fortalece a confiança da população.',
      '{r}A Constituição Federal de 1988 define, no artigo 144, a segurança pública',
      'como "dever do Estado, direito e responsabilidade de todos"{/}. Sob essa',
      'ótica, quando o mesmo policial atua no bairro por longo tempo, moradores',
      'e comerciantes passam a vê-lo como aliado e colaboram com informações, o',
      'que agiliza investigações e enfraquece o domínio de grupos criminosos.'
    ],[
      'Além disso, o policiamento comunitário torna a prevenção eficaz.',
      '{r}No Japão, os "kobans", pequenos postos policiais de bairro, são apontados',
      'como um dos fatores dos baixos índices de violência{/} do país. Nesse',
      'contexto, o policial próximo identifica conflitos, brigas e pontos de',
      'risco antes que se tornem crimes, de modo que muitas ocorrências são',
      'evitadas e a sensação de segurança cresce na comunidade.'
    ],[
      'Portanto, aproximar polícia e comunidade é indispensável. Para isso,',
      '{p}a Secretaria de Defesa Social de Pernambuco deve ampliar as bases',
      'comunitárias, por meio de policiais fixos nos bairros e reuniões com',
      'moradores, a fim de fortalecer a confiança e a segurança de todos{/}.'
    ]
  ],
  notas:[
    'Tema positivo ("importância"): os argumentos são benefícios, não problemas.',
    'Citação com autor e data, um repertório clássico da atividade policial.',
    'O D1 usa a Constituição; o D2 usa um exemplo internacional (Japão).',
    'A proposta é local (SDS-PE), concreta e detalhada.'
  ]
},
{
  id:'m5', curto:'Trânsito',
  tema:'Os desafios para reduzir as mortes no trânsito brasileiro',
  tipo:'Tema de "desafios" → dois obstáculos',
  p:[
    [
      '{r}Segundo a Organização Mundial da Saúde, os acidentes de trânsito',
      'são a principal causa de morte de crianças e jovens de 5 a 29 anos{/}.',
      'No Brasil, esse cenário persiste, {t}sobretudo devido à imprudência',
      'dos condutores e à fiscalização insuficiente nas vias{/}.'
    ],[
      'Em primeiro lugar, a imprudência transforma o veículo em arma.',
      '{r}Embora a Lei Seca, de 2008, tenha estabelecido tolerância zero ao',
      'álcool na direção{/}, muitos motoristas ainda bebem, usam o celular e',
      'excedem a velocidade. Isso ocorre porque prevalece a ideia de que',
      '"comigo não acontece", o que leva a colisões graves e a mortes que',
      'poderiam ser evitadas com atitudes simples de respeito às leis.'
    ],[
      'Além disso, a fiscalização insuficiente reforça a impunidade. {r}A ONU',
      'definiu 2021-2030 como a Década de Ação pela Segurança no Trânsito,',
      'com a meta de reduzir as mortes pela metade{/}. Contudo, quando blitze',
      'e radares são raros, o condutor infrator não teme ser flagrado e',
      'repete o erro, de modo que as regras perdem força e as infrações se',
      'tornam rotina, especialmente entre os motociclistas, os mais expostos.'
    ],[
      'Portanto, reduzir as mortes no trânsito exige ação conjunta. Para',
      'isso, {p}o Detran e as polícias devem ampliar a fiscalização e as',
      'campanhas do Maio Amarelo, por meio de blitze e aulas nas escolas, a',
      'fim de formar condutores conscientes e preservar vidas{/}.'
    ]
  ],
  notas:[
    'Abre com um dado da OMS, citando a fonte, sem inventar números.',
    'D1 (comportamento) usa uma lei; D2 (fiscalização) usa uma meta internacional da ONU.',
    '"Isso ocorre porque" introduz a explicação, a parte que mais pesa no critério 1.',
    'A proposta liga escola e fiscalização, respondendo aos dois argumentos.'
  ]
},
{
  id:'m6', curto:'Saúde mental do policial',
  tema:'A importância do cuidado com a saúde mental dos policiais',
  tipo:'Tema de "importância" → dois benefícios',
  p:[
    [
      '{r}A Lei 14.531, de 2023, instituiu ações de promoção da saúde mental e',
      'de prevenção do suicídio entre profissionais de segurança pública{/}.',
      'Esse cuidado é indispensável, {t}pois protege a vida de quem protege a',
      'sociedade e melhora a qualidade do serviço prestado à população{/}.'
    ],[
      'Em primeiro lugar, a rotina policial expõe o profissional a traumas.',
      'Confrontos, mortes e escalas exaustivas geram estresse contínuo, e o',
      '{r}filósofo Byung-Chul Han, em "Sociedade do Cansaço", alerta que a',
      'cobrança excessiva por desempenho produz esgotamento e depressão{/}.',
      'Sob essa ótica, sem apoio psicológico, muitos policiais adoecem em',
      'silêncio, o que eleva os casos de afastamento e até de suicídio.'
    ],[
      'Além disso, a saúde mental do agente repercute na qualidade do',
      'atendimento. Um profissional esgotado tem mais dificuldade de controlar',
      'emoções, decidir sob pressão e dialogar com o cidadão em uma ocorrência.',
      'Nesse contexto, {r}a Constituição Federal de 1988, no artigo 196, define a saúde',
      'como direito de todos{/}, inclusive de quem veste a farda, de modo que cuidar',
      'dela é também uma forma de garantir uma atuação policial técnica e segura.'
    ],[
      'Portanto, a saúde mental do policial deve ser prioridade. Para isso,',
      '{p}o Governo do Estado deve garantir atendimento psicológico periódico',
      'e sigiloso, por meio de núcleos de apoio nas unidades, a fim de',
      'prevenir o adoecimento e fortalecer a segurança de toda a sociedade{/}.'
    ]
  ],
  notas:[
    'Tema "da casa": abre com a lei específica sobre a saúde mental do profissional de segurança.',
    'Os dois benefícios da tese viram os dois desenvolvimentos: proteger o policial (D1) e melhorar o serviço (D2).',
    'O D2 liga o tema ao cidadão, mostrando que cuidar do policial também é cuidar da sociedade.',
    'Proposta concreta: atendimento periódico e sigiloso, que responde ao estigma de pedir ajuda.'
  ]
},
{
  id:'m7', curto:'Tráfico e juventude',
  tema:'O aliciamento de jovens pelo tráfico de drogas',
  tipo:'Tema de problema → duas causas',
  p:[
    [
      '{r}O filme "Cidade de Deus" retrata crianças que, sem escola e sem',
      'perspectiva, são atraídas pelo tráfico em uma comunidade carioca{/}.',
      'Essa realidade ainda se repete no Brasil, {t}sobretudo pela falta de',
      'oportunidades para os jovens e pela ausência do Estado nas periferias{/}.'
    ],[
      'Em primeiro lugar, a falta de oportunidades torna o crime atraente.',
      '{r}A Constituição Federal de 1988 determina, no artigo 227, que o jovem',
      'deve receber "absoluta prioridade" da família, da sociedade e do Estado{/}.',
      'Contudo, a evasão escolar e o desemprego deixam muitos adolescentes sem',
      'renda e sem perspectiva, de modo que a promessa de dinheiro rápido feita',
      'pelo tráfico parece, para eles, o único caminho possível.'
    ],[
      'Além disso, a ausência do Estado abre espaço para o tráfico. {r}Segundo',
      'o sociólogo Émile Durkheim, quando as normas perdem força, instala-se',
      'a anomia{/}, condição que favorece o desvio de conduta. Nesse sentido, em',
      'bairros sem praças, cultura e serviços públicos, o traficante passa a',
      'impor as próprias regras e a oferecer falsa proteção, o que transforma',
      'crianças em mão de obra para o crime.'
    ],[
      'Portanto, é preciso afastar os jovens do tráfico. Para isso, {p}os',
      'estados e os municípios devem ampliar escolas em tempo integral e',
      'programas como o Proerd, por meio de esporte, cultura e cursos',
      'profissionalizantes, a fim de oferecer um futuro longe do crime{/}.'
    ]
  ],
  notas:[
    'Abertura com obra cultural (filme), descrita em uma frase e ligada ao tema.',
    'D1 usa a Constituição para mostrar a distância entre a lei e a realidade.',
    'D2 usa um conceito sociológico (anomia) e explica como ele aparece no bairro.',
    'A proposta cita o Proerd, programa que a própria PM executa nas escolas.'
  ]
},
{
  id:'m8', curto:'Notícias falsas',
  tema:'Os impactos das notícias falsas na sociedade brasileira',
  tipo:'Tema de "impactos" → duas consequências',
  p:[
    [
      '{r}Em 2016, o Dicionário Oxford elegeu "pós-verdade" como a palavra do',
      'ano, termo que indica o predomínio da emoção sobre os fatos{/}. No',
      'Brasil, as notícias falsas {t}provocam pânico e violência e enfraquecem a',
      'confiança da população nas instituições públicas{/}.'
    ],[
      'Em primeiro lugar, boatos difundidos nas redes geram violência.',
      'Mensagens falsas sobre supostos criminosos já motivaram linchamentos',
      'de pessoas inocentes, confundidas com suspeitos por desconhecidos.',
      '{r}Segundo o sociólogo Zygmunt Bauman, a modernidade líquida é marcada',
      'por medos difusos{/}, e a desinformação explora esse medo, de modo que',
      'parte da população reage com fúria antes de verificar a verdade.'
    ],[
      'Além disso, a desinformação enfraquece a confiança nas instituições.',
      '{r}O documentário "O Dilema das Redes" mostra que os algoritmos',
      'privilegiam conteúdos que geram engajamento, ainda que falsos{/}.',
      'Nesse contexto, notícias inventadas sobre a polícia, a saúde ou as',
      'eleições se espalham mais rápido que os desmentidos, o que reduz a',
      'credibilidade de órgãos essenciais para a vida em sociedade.'
    ],[
      'Portanto, é necessário combater as notícias falsas. Para isso, {p}o',
      'Ministério da Educação deve incluir a educação midiática nas escolas,',
      'por meio de aulas sobre checagem de fontes, a fim de formar cidadãos',
      'capazes de identificar a desinformação antes de compartilhá-la{/}.'
    ]
  ],
  notas:[
    'Tema de "impactos": os desenvolvimentos são consequências, e não causas.',
    'O D1 traz um exemplo concreto (linchamentos) antes do repertório, o que deixa o argumento palpável.',
    'O D2 usa uma obra (documentário) para explicar o mecanismo dos algoritmos.',
    'A proposta aposta em educação, e não em censura, o tom mais seguro para o tema.'
  ]
},
{
  id:'m9', curto:'Câmeras corporais',
  tema:'O uso de câmeras corporais na atividade policial',
  tipo:'Tema com dois lados → posição favorável com condições',
  p:[
    [
      '{r}Para o sociólogo Max Weber, o Estado detém o monopólio do uso',
      'legítimo da força{/}, que deve ser exercido dentro da lei. Nesse sentido,',
      '{t}as câmeras corporais são aliadas da atividade policial, pois',
      'protegem cidadãos e policiais e qualificam a produção de provas{/}.'
    ],[
      'Em primeiro lugar, as câmeras protegem os dois lados da abordagem.',
      '{r}Estudos sobre a Polícia Militar de São Paulo associaram o uso do',
      'equipamento à redução de mortes em intervenções policiais{/}. Isso',
      'ocorre porque o registro estimula condutas técnicas e inibe agressões',
      'contra os agentes, além de afastar denúncias falsas, de modo que a',
      'confiança entre a população e a corporação tende a crescer.'
    ],[
      'Além disso, as gravações qualificam a produção de provas. Imagens de',
      'uma prisão em flagrante, por exemplo, reforçam o depoimento policial',
      'e reduzem dúvidas no processo judicial. {r}Como defendia Cesare',
      'Beccaria, a certeza da punição é mais eficaz que a severidade da pena{/},',
      'e provas sólidas aumentam essa certeza, o que diminui a impunidade e',
      'valoriza o trabalho de quem atua nas ruas.'
    ],[
      'Portanto, o uso de câmeras corporais deve ser ampliado. Para isso,',
      '{p}a Secretaria de Defesa Social deve adotar protocolos claros de uso e',
      'armazenamento das imagens, com treinamento e respeito à Lei Geral de',
      'Proteção de Dados, a fim de garantir transparência e segurança a todos{/}.'
    ]
  ],
  notas:[
    'Tema que divide opiniões: a tese escolhe um lado e mostra que ele beneficia também o policial.',
    'O D1 usa um estudo real sem inventar porcentagens.',
    'O D2 mostra o benefício jurídico (provas) e liga ao combate à impunidade.',
    'A proposta inclui limites (protocolos e LGPD), o que mostra equilíbrio.'
  ]
},
{
  id:'m10', curto:'Ressocialização',
  tema:'Os desafios para a ressocialização de presos no Brasil',
  tipo:'Tema de "desafios" → dois obstáculos',
  p:[
    [
      '{r}A Lei de Execução Penal determina que a execução da pena proporcione',
      'condições para a harmônica integração social do condenado{/}. Entretanto, a',
      'ressocialização ainda é rara no país, {t}sobretudo devido à superlotação dos',
      'presídios e à falta de estudo e trabalho no cárcere{/}.'
    ],[
      'Em primeiro lugar, a superlotação transforma prisões em escolas do',
      'crime. {r}O Brasil possui uma das maiores populações carcerárias do',
      'mundo{/}, e celas lotadas facilitam o domínio de facções sobre os',
      'detentos. {r}Michel Foucault, em "Vigiar e Punir", já apontava que a',
      'prisão pode produzir delinquência em vez de recuperar{/}. Desse modo,',
      'muitos presos saem mais ligados ao crime do que quando entraram.'
    ],[
      'Além disso, a falta de estudo e trabalho dificulta o recomeço. {r}Como',
      'afirmou o educador Paulo Freire, a educação muda pessoas, e pessoas',
      'transformam o mundo{/}. Contudo, sem qualificação e com o estigma de',
      'ex-detento, o egresso encontra portas fechadas no mercado, de modo',
      'que muitos voltam ao crime e a violência continua a atingir a',
      'população que deveria ser protegida pelo sistema penal.'
    ],[
      'Portanto, a ressocialização precisa sair do papel. Para isso, {p}os',
      'governos estaduais devem ampliar vagas e oferecer estudo e trabalho',
      'nos presídios, por meio de parcerias com escolas e empresas, a fim',
      'de reduzir a reincidência e aumentar a segurança da sociedade{/}.'
    ]
  ],
  notas:[
    'Abre com a lei que define o objetivo da pena e mostra o contraste com a realidade.',
    'O D1 combina um dado e um pensador no mesmo parágrafo, sem perder o tamanho de 6 linhas.',
    'O D2 usa Paulo Freire, pernambucano, ligado à solução (educação).',
    'A conclusão deixa claro que ressocializar é uma medida de segurança pública, e não de benevolência.'
  ]
},
{
  id:'m11', curto:'Educação e prevenção',
  tema:'A educação como ferramenta de prevenção da violência',
  tipo:'Tema de "importância" → dois benefícios',
  p:[
    [
      '{r}Segundo Nelson Mandela, "a educação é a arma mais poderosa que você',
      'pode usar para mudar o mundo"{/}. No contexto da segurança pública,',
      '{t}a escola é essencial, pois amplia as oportunidades dos jovens e',
      'forma cidadãos que respeitam direitos e deveres{/}.'
    ],[
      'Em primeiro lugar, a educação abre caminhos longe do crime. {r}O Atlas',
      'da Violência mostra que quase metade das vítimas de homicídio no país',
      'tem entre 15 e 29 anos{/}, faixa em que a evasão escolar é frequente. Nesse',
      'sentido, o jovem que conclui os estudos e se qualifica tem mais chances',
      'de conseguir emprego, o que reduz a atração exercida pelo tráfico e por',
      'outras atividades ilegais nas periferias.'
    ],[
      'Além disso, a escola forma valores de convivência e respeito. {r}O',
      'artigo 205 da Constituição Federal de 1988 afirma que a educação deve',
      'preparar a pessoa para o exercício da cidadania{/}. Sob essa ótica, aulas',
      'que tratam de diálogo, tolerância e respeito às leis ajudam a prevenir',
      'conflitos, bullying e violência doméstica, de modo que a escola atua antes',
      'que o problema chegue às delegacias.'
    ],[
      'Portanto, investir em educação é investir em segurança. Para isso,',
      '{p}os estados devem ampliar as escolas em tempo integral e manter',
      'parcerias com a Polícia Militar, por meio de programas como o',
      'Proerd, a fim de afastar os jovens da violência e das drogas{/}.'
    ]
  ],
  notas:[
    'Citação famosa e curta na abertura, ligada logo em seguida ao recorte (segurança pública).',
    'O D1 trata do benefício econômico (oportunidades); o D2, do benefício social (valores).',
    'O fechamento do D2 ("antes que o problema chegue às delegacias") reforça a ideia de prevenção.',
    'A conclusão começa com uma frase de efeito curta e depois traz a proposta completa.'
  ]
},
{
  id:'m12', curto:'Maioridade penal',
  tema:'A redução da maioridade penal como solução para a violência',
  tipo:'Tema polêmico → posição contrária, fundamentada na Constituição',
  p:[
    [
      '{r}A Constituição Federal de 1988, no artigo 228, determina que os',
      'menores de 18 anos são penalmente inimputáveis{/}. Embora a proposta de',
      'reduzir essa idade ganhe apoio diante da violência, {t}ela não resolve o',
      'problema, pois ignora suas causas sociais e a falência das prisões{/}.'
    ],[
      'Em primeiro lugar, a medida não ataca as causas da criminalidade',
      'juvenil. {r}No livro "Capitães da Areia", Jorge Amado retrata meninos',
      'abandonados que entram no crime por falta de família e de escola{/}.',
      'Nesse sentido, o adolescente infrator costuma ser, antes, vítima da',
      'evasão escolar e do aliciamento, de modo que puni-lo mais cedo não',
      'impede que outros jovens sejam recrutados pelo crime organizado.'
    ],[
      'Além disso, o sistema prisional não recupera nem os adultos. {r}O',
      'Brasil possui uma das maiores populações carcerárias do mundo{/}, com',
      'celas superlotadas e dominadas por facções. Sob essa ótica, colocar',
      'adolescentes nesse ambiente os aproximaria de criminosos experientes,',
      'o que tende a aumentar a reincidência e a violência, em vez de',
      'garantir a segurança desejada pela população.'
    ],[
      'Portanto, a redução da maioridade penal não é a solução. Em vez',
      'disso, {p}o Estado deve aplicar com rigor as medidas socioeducativas do',
      'Estatuto da Criança e do Adolescente e ampliar a educação integral, a fim',
      'de responsabilizar o infrator e prevenir novos crimes{/}.'
    ]
  ],
  notas:[
    'Tema polêmico: a introdução reconhece o outro lado ("ganhe apoio diante da violência") antes da tese.',
    'A posição escolhida é a que tem base constitucional, a mais segura para uma prova de carreira policial.',
    'Os dois argumentos atacam a eficácia da medida, sem minimizar a violência.',
    'A proposta não é "não fazer nada": defende responsabilizar o infrator pelo ECA.'
  ]
},
{
  id:'m13', curto:'Apostas on-line',
  tema:'Os impactos das apostas on-line na sociedade brasileira',
  tipo:'Tema de "impactos" → duas consequências',
  p:[
    [
      '{r}A Lei 14.790, de 2023, regulamentou as apostas de quota fixa, as',
      'chamadas "bets"{/}, que se popularizaram com a promessa de lucro fácil.',
      'Esse crescimento preocupa, {t}pois as apostas provocam endividamento',
      'e vício e podem ser usadas pelo crime para lavar dinheiro{/}.'
    ],[
      'Em primeiro lugar, as apostas levam famílias ao endividamento.',
      'A publicidade constante, inclusive com celebridades, vende a ideia de',
      'que é possível enriquecer com poucos cliques. {r}Para o filósofo',
      'Byung-Chul Han, a sociedade do desempenho produz sujeitos ansiosos e',
      'esgotados{/}, o que torna o apostador vulnerável à compulsão, de modo',
      'que salários e até benefícios sociais são consumidos pelo jogo.'
    ],[
      'Além disso, as plataformas podem servir ao crime organizado. Sites',
      'sem autorização movimentam dinheiro sem controle, o que facilita a',
      'lavagem de recursos do tráfico e de golpes. {r}Segundo Émile Durkheim,',
      'quando as normas perdem força, instala-se a anomia{/}, e o ambiente',
      'virtual pouco fiscalizado favorece fraudes, como a manipulação de',
      'resultados esportivos, que prejudica apostadores e o próprio esporte.'
    ],[
      'Portanto, é preciso conter os danos das apostas on-line. Para isso,',
      '{p}o Ministério da Fazenda deve bloquear os sites ilegais e limitar a',
      'publicidade, em parceria com as polícias, a fim de proteger as',
      'famílias e impedir que o setor seja usado para lavar dinheiro{/}.'
    ]
  ],
  notas:[
    'Tema atual: a introdução já apresenta a lei que regulamentou o setor.',
    'O D1 trata do dano social (dívidas e vício); o D2 liga o tema à segurança pública (lavagem de dinheiro).',
    'Os repertórios filosóficos são explicados e aplicados ao apostador e ao ambiente virtual.',
    'A proposta tem dois focos, um para cada argumento: proteger as famílias e asfixiar o crime.'
  ]
},
{
  id:'m14', curto:'Inteligência artificial',
  tema:'Os riscos da inteligência artificial para a segurança e a privacidade',
  tipo:'Tema de "riscos" → duas ameaças',
  p:[
    [
      '{r}No romance "1984", George Orwell descreve uma sociedade vigiada o',
      'tempo todo pelo "Grande Irmão"{/}. Com a inteligência artificial (IA), parte',
      'dessa ficção se aproxima da realidade, {t}sobretudo pela facilidade de criar',
      'fraudes digitais e pela ameaça à privacidade dos cidadãos{/}.'
    ],[
      'Em primeiro lugar, a IA facilita a criação de fraudes convincentes.',
      'Vídeos e áudios falsos, os chamados "deepfakes", imitam a voz e o rosto de',
      'pessoas reais e já são usados em golpes e extorsões. {r}Embora a Lei 14.155,',
      'de 2021, tenha endurecido as penas das fraudes eletrônicas{/}, a punição',
      'continua rara, pois a vítima dificilmente percebe a farsa e a investigação',
      'depende de perícia especializada.'
    ],[
      'Além disso, a coleta massiva de dados ameaça a privacidade. Sistemas',
      'de IA dependem de grandes volumes de informações pessoais, muitas',
      'vezes coletadas sem que o usuário saiba. {r}A Lei Geral de Proteção de',
      'Dados, de 2018, exige transparência no uso dessas informações{/}, mas',
      'a fiscalização ainda é limitada, de modo que dados vazados alimentam',
      'golpes e expõem a intimidade de milhões de brasileiros.'
    ],[
      'Portanto, a inteligência artificial requer cautela. Para isso,',
      '{p}o Congresso Nacional deve regulamentar a tecnologia e responsabilizar',
      'as plataformas, e as polícias devem investir em perícia digital, a',
      'fim de proteger os cidadãos sem impedir o avanço tecnológico{/}.'
    ]
  ],
  notas:[
    'Abertura com obra literária clássica ligada à ideia de vigilância.',
    'O D1 explica o que é deepfake antes de usar o termo, como deve ser feito com palavras técnicas.',
    'Os dois desenvolvimentos usam leis brasileiras recentes, sem números inventados.',
    'A conclusão reconhece o valor da tecnologia ("sem impedir o avanço"), o que mostra equilíbrio.'
  ]
},
{
  id:'m15', curto:'Telas na infância',
  tema:'O uso excessivo de celulares e telas por crianças e adolescentes',
  tipo:'Tema de problema → duas consequências',
  p:[
    [
      '{r}Em 2025, a Lei 15.100 restringiu o uso de celulares nas escolas de',
      'educação básica{/}, reconhecendo um problema que vai além da sala de aula.',
      'O uso excessivo de telas {t}prejudica a saúde mental e o aprendizado',
      'dos jovens e os expõe a riscos no ambiente virtual{/}.'
    ],[
      'Em primeiro lugar, o excesso de telas afeta a mente e os estudos.',
      'Horas diante do celular reduzem o sono, a concentração e o convívio',
      'com a família. {r}Para o filósofo Byung-Chul Han, o excesso de',
      'estímulos gera uma atenção dispersa e cansada{/}. Nesse sentido, a',
      'criança troca a leitura e as brincadeiras pela rolagem infinita, o',
      'que compromete o aprendizado e favorece a ansiedade.'
    ],[
      'Além disso, a internet sem supervisão expõe os jovens a perigos.',
      'Crianças e adolescentes acessam conteúdos violentos, sofrem ataques',
      'de colegas e podem ser abordados por criminosos que se passam por',
      'amigos. {r}Desde 2024, a Lei 14.811 tipifica o cyberbullying como',
      'crime{/}, mas muitos pais desconhecem o que os filhos fazem on-line, de',
      'modo que os casos só são descobertos quando o dano já ocorreu.'
    ],[
      'Portanto, o uso das telas na infância precisa de limites. Para',
      'isso, {p}as escolas devem oferecer educação digital e orientar os pais, e',
      'as famílias devem usar controle parental e horários definidos, a fim de',
      'garantir uma infância saudável e segura{/}.'
    ]
  ],
  notas:[
    'A introdução usa uma lei de 2025, mostrando que o candidato acompanha o noticiário.',
    'O D1 trata da saúde e do aprendizado; o D2, da segurança no ambiente virtual.',
    'O D2 descreve riscos concretos antes de citar a lei, o que deixa o argumento claro.',
    'A proposta divide responsabilidades entre escola e família, sem demonizar a tecnologia.'
  ]
},
{
  id:'m16', curto:'Valorização do policial',
  tema:'A valorização do profissional de segurança pública',
  tipo:'Tema de "importância" → dois benefícios',
  p:[
    [
      '{r}O artigo 144 da Constituição Federal de 1988 define a segurança',
      'pública como "dever do Estado, direito e responsabilidade de todos"{/}.',
      'Para cumprir esse dever, {t}valorizar o policial é essencial, pois melhora',
      'o serviço prestado e protege a saúde de quem protege a sociedade{/}.'
    ],[
      'Em primeiro lugar, a valorização torna o serviço mais eficiente.',
      'Formação continuada, equipamentos modernos e salário digno permitem que',
      'o policial atue com técnica e segurança. {r}A Lei Orgânica Nacional das',
      'Polícias Militares, de 2023, reforçou a importância de garantir direitos e',
      'condições de trabalho a esses profissionais{/}, o que mostra que a qualidade',
      'do atendimento ao cidadão depende desse investimento.'
    ],[
      'Além disso, essa valorização protege quem arrisca a vida. Escalas',
      'exaustivas e a exposição constante à violência adoecem muitos agentes.',
      '{r}Embora a Lei 14.531, de 2023, preveja ações de saúde mental para esses',
      'profissionais{/}, o atendimento ainda é insuficiente. Nesse contexto, cresce',
      'o número de afastamentos, o que reduz o efetivo nas ruas e prejudica a',
      'segurança de toda a sociedade.'
    ],[
      'Portanto, valorizar o policial é investir em segurança. Para isso,',
      '{p}o Governo do Estado deve garantir formação, equipamentos, salário',
      'digno e apoio psicológico, por meio de um plano de carreira claro,',
      'a fim de oferecer à população um serviço policial eficiente e humano{/}.'
    ]
  ],
  notas:[
    'Tema "da casa": mostra conhecimento da carreira sem soar como reclamação.',
    'A tese liga o policial ao cidadão: valorizar o agente melhora o serviço para todos.',
    'Os dois desenvolvimentos usam leis de 2023 sobre a carreira e a saúde do profissional.',
    'O fechamento do D2 transforma o problema individual (afastamentos) em problema coletivo (menos efetivo).'
  ]
},
{
  id:'m17', curto:'Violência nas escolas',
  tema:'A violência nas escolas e o bullying',
  tipo:'Tema de problema → duas causas',
  p:[
    [
      '{r}Segundo o educador Paulo Freire, a educação muda pessoas, e pessoas',
      'transformam o mundo{/}. No entanto, a violência nas escolas brasileiras',
      'compromete essa missão, {t}sobretudo pela intolerância naturalizada',
      'entre os alunos e pela falta de apoio psicológico nas instituições{/}.'
    ],[
      'Em primeiro lugar, a intolerância é tratada como brincadeira.',
      'Apelidos ofensivos, exclusão e humilhações, presenciais ou virtuais,',
      'muitas vezes são ignorados por colegas e adultos. {r}Desde 2024, a',
      'Lei 14.811 tipifica o bullying e o cyberbullying como crimes{/}, o que',
      'mostra a gravidade do problema, já que a vítima pode adoecer ou',
      'reagir com violência, ampliando o ciclo de agressões na escola.'
    ],[
      'Além disso, faltam profissionais para acolher os estudantes. Muitas',
      'escolas não contam com psicólogos nem assistentes sociais, embora',
      '{r}a Lei 13.935, de 2019, preveja esses serviços na rede pública{/}.',
      'Nesse sentido, sinais de sofrimento passam despercebidos, de modo que',
      'conflitos simples evoluem para agressões e, em casos extremos, para',
      'ataques que chocam o país.'
    ],[
      'Portanto, é urgente combater a violência nas escolas. Para isso, {p}as',
      'secretarias de educação devem contratar psicólogos e assistentes',
      'sociais e promover rodas de diálogo, com apoio da ronda escolar, a',
      'fim de transformar a escola em um espaço seguro e acolhedor{/}.'
    ]
  ],
  notas:[
    'Abertura com o educador pernambucano, ligada ao papel da escola.',
    'D1 (causa cultural) e D2 (causa estrutural) seguem a ordem anunciada na tese.',
    'O D2 cita uma lei pouco conhecida (13.935/2019), o que impressiona o corretor se usada com precisão.',
    'A proposta combina acolhimento (psicólogos) e segurança (ronda escolar), sem exageros.'
  ]
},
{
  id:'m18', curto:'Direitos humanos',
  tema:'Direitos humanos e atividade policial',
  tipo:'Tema de relação → dois motivos para conciliar',
  p:[
    [
      '{r}Segundo Norberto Bobbio, o desafio atual dos direitos humanos não é',
      'justificá-los, mas protegê-los{/}. Nesse cenário, a polícia ocupa papel',
      'central, e {t}respeitar esses direitos fortalece a atividade policial,',
      'pois garante legitimidade à corporação e protege o próprio policial{/}.'
    ],[
      'Em primeiro lugar, a atuação legal gera confiança da população. {r}Max',
      'Weber afirma que o Estado detém o monopólio do uso legítimo da força{/}, ou',
      'seja, ela só é aceita quando segue a lei. Desse modo, abordagens técnicas',
      'e proporcionais aproximam o cidadão da polícia, o que aumenta as denúncias',
      'e a colaboração, enquanto abusos afastam a comunidade e favorecem o',
      'domínio de criminosos sobre os bairros.'
    ],[
      'Além disso, os direitos humanos também protegem quem veste a farda.',
      '{r}A Declaração Universal de 1948 garante a todo ser humano o direito à vida',
      'e à segurança pessoal{/}, inclusive aos policiais. Nesse sentido, condições',
      'dignas de trabalho, equipamentos de proteção e atenção à saúde mental',
      'são garantias desses agentes, de modo que essa defesa fortalece a própria',
      'atividade policial.'
    ],[
      'Portanto, direitos humanos e polícia caminham juntos. Para isso,',
      '{p}as academias de polícia devem reforçar a formação em uso progressivo',
      'da força e direitos humanos, por meio de cursos contínuos, a fim de',
      'garantir uma atuação legal, eficiente e segura{/}.'
    ]
  ],
  notas:[
    'O tema mais delicado para um futuro policial: a tese mostra que direitos humanos fortalecem a polícia.',
    'O D1 usa Weber para explicar por que a força precisa ser legal para ser aceita.',
    'O D2 vira o jogo: os direitos humanos também protegem o próprio policial.',
    'A proposta fala em uso progressivo da força, termo técnico da formação policial.'
  ]
},
{
  id:'m19', curto:'Chuvas e desastres',
  tema:'Os desafios para prevenir desastres causados pelas chuvas',
  tipo:'Tema de "desafios" → duas causas',
  p:[
    [
      '{r}Em maio de 2022, chuvas intensas causaram deslizamentos no Recife e',
      'na Região Metropolitana, com mais de cem mortes{/}. Tragédias como essa',
      'se repetem no Brasil, {t}sobretudo pela ocupação irregular de áreas de',
      'risco e pela falta de planejamento urbano nas cidades{/}.'
    ],[
      'Em primeiro lugar, a falta de moradia empurra famílias para o risco.',
      'Sem renda para pagar aluguel em áreas seguras, muitas pessoas ocupam',
      'morros e margens de rios. {r}O geógrafo Milton Santos chamou de "cidadania',
      'mutilada" a condição de quem tem direitos só no papel{/}. Sob essa ótica, o',
      'direito à moradia, previsto na Constituição Federal de 1988, não chega a',
      'essas famílias, que ficam expostas a deslizamentos e enchentes.'
    ],[
      'Além disso, o poder público investe pouco em prevenção. Drenagem',
      'precária, obras de contenção inacabadas e sistemas de alerta pouco',
      'conhecidos agravam os efeitos das chuvas. {r}O artigo 225 da Constituição',
      'impõe ao poder público o dever de preservar o meio ambiente{/}, e o',
      'desmatamento das encostas amplia o perigo, de modo que cada temporal se',
      'transforma em uma ameaça à vida da população.'
    ],[
      'Portanto, é preciso agir antes das chuvas. Para isso, {p}as prefeituras',
      'e o governo do estado devem fazer obras de contenção e ampliar os',
      'alertas por SMS, por meio da Defesa Civil, e criar programas de',
      'moradia, a fim de retirar famílias das áreas de risco com dignidade{/}.'
    ]
  ],
  notas:[
    'Repertório local e recente (Recife, 2022): mostra que o candidato conhece a realidade de Pernambuco.',
    'O D1 trata da causa social (moradia); o D2, da causa estrutural (falta de prevenção).',
    'Milton Santos e a Constituição dão base aos dois argumentos.',
    'A proposta tem medidas imediatas (alertas, contenção) e de longo prazo (moradia).'
  ]
},
{
  id:'m20', curto:'Pessoa idosa',
  tema:'A violência contra a pessoa idosa',
  tipo:'Tema de problema → duas causas',
  p:[
    [
      '{r}O Estatuto da Pessoa Idosa, de 2003, determina que nenhuma pessoa',
      'idosa será objeto de negligência, violência ou opressão{/}. Entretanto,',
      'essa garantia é desrespeitada no Brasil, {t}sobretudo pela dependência',
      'dos idosos em relação aos familiares e pela falta de fiscalização{/}.'
    ],[
      'Em primeiro lugar, grande parte das agressões ocorre dentro de casa.',
      'Muitos idosos dependem dos filhos ou netos para cuidados e renda e, por',
      'isso, sofrem maus-tratos e abuso financeiro em silêncio. {r}Com o conceito',
      'de "banalidade do mal", Hannah Arendt mostrou que pessoas comuns podem',
      'praticar crueldades sem refletir sobre elas{/}, e é o que ocorre quando a',
      'agressão vira rotina familiar e ninguém a denuncia.'
    ],[
      'Além disso, a fiscalização e os canais de denúncia são falhos.',
      'Vizinhos, médicos e bancos nem sempre sabem como agir ao perceber sinais',
      'de abuso, e muitos idosos desconhecem {r}o Disque 100, canal federal de',
      'denúncia de violações de direitos humanos{/}. Golpes digitais, como o do',
      'falso parente, também exploram essa população, de modo que a violência',
      'ganha novas formas e a proteção legal não alcança quem mais precisa dela.'
    ],[
      'Portanto, é necessário proteger a pessoa idosa. Para isso, {p}os',
      'municípios devem ampliar visitas da assistência social e centros de',
      'convivência, por meio de parcerias com as polícias, a fim de identificar',
      'os abusos cedo e garantir um envelhecimento digno{/}.'
    ]
  ],
  notas:[
    'Abre com a lei específica do tema, com o ano.',
    'O D1 usa o conceito de "banalidade do mal" com o sentido correto: pessoas comuns praticando crueldades sem refletir sobre elas.',
    'O D2 usa como repertório um canal real de denúncia (Disque 100) e liga o tema aos golpes digitais.',
    'A proposta aposta em identificação precoce, com assistência social e polícia trabalhando juntas.'
  ]
},
{
  id:'m21', curto:'Crime organizado',
  tema:'O avanço do crime organizado e das facções criminosas no Brasil',
  tipo:'Tema de problema → duas causas',
  p:[
    [
      '{r}O filme "Tropa de Elite" retrata o poder do tráfico e a pressão',
      'que o crime organizado exerce sobre comunidades e instituições{/}. Essa',
      'realidade persiste no Brasil, {t}sobretudo pelo controle das facções',
      'dentro dos presídios e pelo combate insuficiente ao seu dinheiro{/}.'
    ],[
      'Em primeiro lugar, os presídios se tornaram centros de comando.',
      '{r}O Brasil possui uma das maiores populações carcerárias do mundo{/}, e a',
      'superlotação permite que facções recrutem presos e imponham suas regras.',
      'Nesse sentido, celulares que entram nas celas possibilitam que líderes',
      'ordenem crimes de dentro da prisão, de modo que a pena não interrompe a',
      'atividade criminosa, mas a fortalece.'
    ],[
      'Além disso, o dinheiro do crime circula sem controle. As facções',
      'lavam recursos do tráfico em empresas de fachada, imóveis e até',
      'apostas on-line. {r}Segundo Cesare Beccaria, a certeza da punição é',
      'mais eficaz do que a severidade da pena{/}, e, enquanto as prisões de',
      'integrantes não atingirem o patrimônio do grupo, novos membros',
      'ocuparão os lugares vagos e a organização seguirá ativa.'
    ],[
      'Portanto, é preciso enfraquecer o crime organizado. Para isso, {p}as',
      'polícias, a Receita Federal e o Ministério Público devem integrar a',
      'inteligência financeira e bloquear celulares nos presídios, a fim de',
      'cortar o comando e o dinheiro das facções{/}.'
    ]
  ],
  notas:[
    'Não cita nomes de facções: o texto fala do fenômeno, como recomenda o kit do tema.',
    'O D1 mostra o presídio como causa; o D2, o dinheiro. Cada um vira uma parte da proposta.',
    'O D2 conecta o tema a outro assunto atual (apostas on-line), o que enriquece a informatividade.',
    'A proposta é técnica: inteligência financeira e bloqueio de comunicação, sem soluções extremas.'
  ]
},
{
  id:'m22', curto:'Racismo',
  tema:'O combate ao racismo na sociedade brasileira',
  tipo:'Tema de problema → duas causas',
  p:[
    [
      '{r}O Brasil foi o último país das Américas a abolir a escravidão, em',
      '1888{/}, e a abolição não veio acompanhada de terra, escola ou trabalho.',
      'Ainda hoje, o racismo persiste, {t}sobretudo pela herança desigual da',
      'escravidão e pela impunidade dos crimes de discriminação{/}.'
    ],[
      'Em primeiro lugar, a desigualdade criada pela escravidão permanece.',
      'Sem políticas de inclusão após 1888, a população negra foi empurrada',
      'para as periferias e para os empregos mais precários. {r}O Atlas da',
      'Violência mostra que a maioria das vítimas de homicídio no país é',
      'negra{/}, o que revela como essa herança ainda define quem vive e quem',
      'morre nas cidades brasileiras.'
    ],[
      'Além disso, a discriminação ainda é pouco punida. {r}Embora a Lei',
      '14.532, de 2023, tenha equiparado a injúria racial ao racismo{/}, muitas',
      'vítimas não denunciam por descrença na justiça, e ofensas são tratadas',
      'como "brincadeira". Nesse contexto, a impunidade naturaliza o',
      'preconceito, de modo que ele se repete nas escolas, no trabalho e',
      'nas redes sociais.'
    ],[
      'Portanto, combater o racismo exige ação contínua. Para isso, {p}as',
      'escolas devem cumprir a lei que tornou obrigatório o ensino da história',
      'afro-brasileira, e as polícias devem reforçar a formação em direitos',
      'humanos, a fim de garantir igualdade de tratamento a todos{/}.'
    ]
  ],
  notas:[
    'Abertura histórica com data precisa (1888), que explica a origem do problema.',
    'O D1 liga a história a um dado atual; o D2 usa uma lei de 2023 e mostra por que ela não basta.',
    'O tom é firme e respeitoso, sem acusar instituições inteiras.',
    'A proposta inclui a própria polícia, o que mostra maturidade para a carreira.'
  ]
},
{
  id:'m23', curto:'Armas de fogo',
  tema:'A ampliação do acesso às armas de fogo pela população',
  tipo:'Tema polêmico → posição contrária, com dados e lei',
  p:[
    [
      '{r}O Estatuto do Desarmamento, de 2003, estabeleceu regras rígidas',
      'para a posse e o porte de armas de fogo no Brasil{/}. Ampliar o acesso a',
      'elas, porém, {t}não garante segurança, pois torna fatais conflitos banais e',
      'favorece seu desvio para o crime organizado{/}.'
    ],[
      'Em primeiro lugar, a arma em casa transforma brigas em tragédias.',
      'Discussões de trânsito, desentendimentos entre vizinhos e episódios de',
      'violência doméstica podem terminar em morte quando há um revólver ao',
      'alcance. {r}Hobbes já afirmava que, sem o controle do Estado, os conflitos',
      'tendem à "guerra de todos contra todos"{/}, de modo que mais armamento nas',
      'mãos da população aumenta o risco de mortes evitáveis.'
    ],[
      'Além disso, o armamento legal pode abastecer o crime. Armas roubadas',
      'ou desviadas de residências e empresas acabam nas mãos de criminosos,',
      'que as usam em assaltos e ataques. {r}Segundo o Atlas da Violência, a maior',
      'parte dos homicídios no país é cometida com armas de fogo{/}. Nesse sentido,',
      'quanto maior a circulação desse material, maior é a chance de que parte',
      'dele sirva ao crime organizado.'
    ],[
      'Portanto, ampliar o acesso às armas não é a solução. Em vez disso, {p}o',
      'Governo Federal deve manter o controle rigoroso de registros e fortalecer',
      'o rastreamento, por meio da integração de dados entre as polícias, a fim',
      'de tirar armamentos ilegais de circulação{/}.'
    ]
  ],
  notas:[
    'Tema polêmico: a tese escolhe um lado e o defende com lei e dado, sem ironizar quem pensa diferente.',
    'O D1 usa exemplos do cotidiano policial (trânsito, vizinhos, violência doméstica).',
    'O D2 explica o caminho da arma legal até o crime, ligando o tema à segurança pública.',
    'A conclusão usa "Em vez disso" para propor uma alternativa concreta.'
  ]
},
{
  id:'m24', curto:'Violência contra crianças',
  tema:'A violência contra crianças e adolescentes',
  tipo:'Tema de problema → duas causas',
  p:[
    [
      '{r}A Constituição Federal de 1988 determina, no artigo 227, que crianças',
      'e adolescentes devem receber "absoluta prioridade" da família, da sociedade',
      'e do Estado{/}. Na prática, a violência contra esse público persiste,',
      '{t}sobretudo porque ocorre dentro de casa e porque a rede de proteção é falha{/}.'
    ],[
      'Em primeiro lugar, grande parte das agressões acontece no lar. O',
      'agressor costuma ser alguém próximo, e a criança, por medo ou dependência,',
      'não consegue contar o que sofre. {r}Como mostra Gilberto Dimenstein em "O',
      'Cidadão de Papel", muitos direitos existem só na lei{/}. Nesse sentido,',
      'quando ninguém percebe os sinais, a prioridade garantida no papel não',
      'chega à vítima, e o abuso pode durar anos.'
    ],[
      'Além disso, a rede de proteção não consegue atender à demanda.',
      'Conselhos tutelares sobrecarregados e professores sem preparo para',
      'identificar sinais de abuso atrasam as denúncias. {r}O Estatuto da',
      'Criança e do Adolescente adota a doutrina da proteção integral{/}, mas, sem',
      'estrutura, essa garantia não se cumpre, de modo que muitas vítimas',
      'só recebem ajuda quando a violência já se agravou.'
    ],[
      'Portanto, proteger a infância é urgente. Para isso, {p}as escolas devem',
      'capacitar professores para identificar sinais de violência, e os',
      'municípios devem fortalecer os conselhos tutelares, a fim de',
      'garantir a prioridade absoluta prevista na Constituição{/}.'
    ]
  ],
  notas:[
    'A citação literal ("absoluta prioridade") dá força à introdução.',
    'O D1 explica por que a violência fica escondida; o D2, por que a ajuda demora.',
    'O ECA e Dimenstein mostram a distância entre a lei e a realidade, ideia central do texto.',
    'A conclusão retoma a Constituição da introdução, fechando o texto em círculo.'
  ]
},
{
  id:'m25', curto:'Assédio no transporte',
  tema:'O assédio sexual contra mulheres no transporte público',
  tipo:'Tema de problema → duas causas',
  p:[
    [
      '{r}Desde 2018, a Lei 13.718 considera crime a importunação sexual{/},',
      'prática comum em ônibus, metrôs e terminais. Ainda assim, o assédio',
      'persiste, {t}sobretudo pela cultura que objetifica o corpo feminino e',
      'pela dificuldade de denunciar no momento do crime{/}.'
    ],[
      'Em primeiro lugar, o assédio foi naturalizado pela sociedade.',
      '"Cantadas", olhares insistentes e toques indesejados ainda são vistos',
      'como parte da rotina das mulheres. {r}Segundo Pierre Bourdieu, a violência',
      'simbólica é a dominação aceita como natural pelos costumes{/}. Sob essa',
      'ótica, muitas vítimas mudam de horário, de roupa ou de trajeto para evitar',
      'o abuso, enquanto o agressor segue sem ser incomodado.'
    ],[
      'Além disso, denunciar no momento da agressão é difícil. Em veículos',
      'lotados, a vítima sente medo e vergonha, e nem sempre há câmeras, agentes',
      'ou canais rápidos para pedir ajuda. {r}A Agenda 2030 da ONU, em seu Objetivo',
      '5, propõe eliminar a violência contra as mulheres{/}. Contudo, sem estrutura',
      'para registrar a ocorrência, o agressor desce na parada seguinte e o crime',
      'fica impune.'
    ],[
      'Portanto, é preciso garantir a segurança das mulheres no transporte.',
      'Para isso, {p}as empresas e as polícias devem instalar câmeras nos',
      'veículos e criar canais de denúncia por aplicativo, além de campanhas',
      'educativas, a fim de punir os agressores e proteger as passageiras{/}.'
    ]
  ],
  notas:[
    'A introdução cita a lei específica e o ano, sem copiar o texto legal.',
    'O D1 mostra o efeito injusto do assédio: a vítima muda a rotina, o agressor não.',
    'O D2 descreve a cena concreta (veículo lotado, agressor que desce) para explicar a impunidade.',
    'A proposta tem tecnologia, denúncia e educação, ligadas aos dois argumentos.'
  ]
},
{
  id:'m26', curto:'Dependência química',
  tema:'Os desafios no combate à dependência química',
  tipo:'Tema de "desafios" → dois obstáculos',
  p:[
    [
      '{r}A Lei 13.840, de 2019, reforçou o acolhimento e o tratamento dos',
      'usuários de drogas no país{/}. Mesmo assim, a dependência química segue',
      'como desafio, {t}sobretudo pelo estigma que recai sobre o usuário e pela',
      'falta de tratamento acessível na rede pública{/}.'
    ],[
      'Em primeiro lugar, o estigma afasta o dependente da ajuda. Muitos',
      'veem o usuário apenas como criminoso ou como alguém "sem força de',
      'vontade", e a família esconde o problema por vergonha. {r}A Lei de',
      'Drogas, de 2006, diferencia o usuário do traficante{/}, mas esse',
      'preconceito persiste, de modo que o dependente só procura ajuda',
      'quando já perdeu emprego, laços familiares e saúde.'
    ],[
      'Além disso, o tratamento ainda é difícil de acessar. Os Centros de',
      'Atenção Psicossocial especializados em álcool e drogas (CAPS AD) são poucos',
      'diante da demanda, e as filas são longas. {r}A Constituição Federal de 1988,',
      'no artigo 196, define a saúde como direito de todos e dever do Estado{/}.',
      'Nesse contexto, quem não consegue atendimento volta ao consumo e, muitas',
      'vezes, ao ciclo de dívidas com o tráfico, que alimenta a violência.'
    ],[
      'Portanto, a dependência química deve ser tratada como questão de',
      'saúde. Para isso, {p}o Ministério da Saúde deve ampliar os CAPS AD,',
      'por meio de verbas e equipes especializadas, e as escolas devem',
      'manter o Proerd, a fim de tratar quem adoeceu e prevenir novos casos{/}.'
    ]
  ],
  notas:[
    'Separa com clareza o usuário (saúde) do traficante (crime), como faz a Lei de Drogas.',
    'O D1 trata do preconceito; o D2, da falta de estrutura, cada um com uma base legal.',
    'O fechamento do D2 liga o tema à segurança pública (dívidas com o tráfico).',
    'A proposta combina tratamento (CAPS AD) e prevenção (Proerd).'
  ]
},
{
  id:'m27', curto:'Ética e corrupção',
  tema:'Ética e corrupção no serviço público',
  tipo:'Tema de problema → duas causas',
  p:[
    [
      '{r}O artigo 37 da Constituição Federal de 1988 impõe à administração',
      'pública os princípios da legalidade, impessoalidade, moralidade,',
      'publicidade e eficiência{/}. A corrupção, porém, ainda desafia o país,',
      '{t}sobretudo pela cultura de privilégios e pela impunidade{/}.'
    ],[
      'Em primeiro lugar, a cultura de privilégios favorece desvios.',
      '{r}Em "Raízes do Brasil", Sérgio Buarque de Holanda descreve o "homem',
      'cordial", que mistura o público e o privado{/}. Sob essa ótica, o',
      '"jeitinho", o favor ao conhecido e a troca de vantagens são vistos',
      'como normais, de modo que pequenas desonestidades preparam o terreno',
      'para esquemas maiores dentro das instituições.'
    ],[
      'Além disso, a impunidade estimula novos casos de corrupção.',
      'Processos longos, recursos sucessivos e penas raramente cumpridas passam',
      'a mensagem de que o crime compensa. {r}Para Rousseau, o pacto social existe',
      'para garantir o bem comum{/}, e a corrupção impune rompe esse acordo, o',
      'que faz a população perder a confiança no Estado e nos próprios agentes',
      'públicos.'
    ],[
      'Portanto, a ética deve guiar o serviço público. Para isso, {p}as',
      'corregedorias e o Ministério Público devem fortalecer a fiscalização,',
      'e os cursos de formação devem tratar de ética, a fim de garantir',
      'servidores, inclusive policiais, comprometidos com o interesse público{/}.'
    ]
  ],
  notas:[
    'Os cinco princípios do art. 37 (LIMPE) também caem na prova objetiva: vale decorar.',
    'O D1 usa um clássico da sociologia brasileira para explicar o "jeitinho".',
    'O D2 mostra a consequência mais grave: a perda de confiança no Estado.',
    'Não cita políticos nem partidos, e a proposta inclui a própria polícia.'
  ]
},
{
  id:'m28', curto:'Seca no Sertão',
  tema:'Os desafios da convivência com a seca no Sertão',
  tipo:'Tema de "desafios" → dois obstáculos',
  p:[
    [
      '{r}Em "Vidas Secas", Graciliano Ramos retrata a família de Fabiano,',
      'obrigada a fugir da seca em busca de sobrevivência{/}. Décadas depois, o',
      'sertanejo ainda sofre com a estiagem, {t}sobretudo pela má distribuição',
      'da água e pela falta de políticas permanentes para o semiárido{/}.'
    ],[
      'Em primeiro lugar, a água ainda é mal distribuída no semiárido.',
      'Muitas comunidades rurais dependem de carros-pipa e de açudes que secam',
      'nos meses mais quentes. {r}A transposição do Rio São Francisco levou recursos',
      'hídricos a regiões de Pernambuco e de outros estados do Nordeste{/}, mas os',
      'ramais e as adutoras ainda não chegam a muitas localidades, de modo que',
      'famílias inteiras seguem sem abastecimento regular.'
    ],[
      'Além disso, o poder público age mais na emergência do que na',
      'prevenção. {r}O pernambucano Josué de Castro mostrou que a fome é',
      'resultado de escolhas sociais, e não da natureza{/}. Sob essa ótica,',
      'a seca só vira tragédia quando faltam cisternas, apoio técnico ao',
      'agricultor e crédito para culturas adaptadas, o que mantém o ciclo',
      'de perdas, endividamento e migração para as grandes cidades.'
    ],[
      'Portanto, é preciso conviver com o semiárido de forma permanente.',
      'Para isso, {p}os governos devem concluir as obras hídricas e ampliar',
      'o programa de cisternas, por meio de assistência técnica rural, a',
      'fim de garantir água e dignidade ao povo sertanejo{/}.'
    ]
  ],
  notas:[
    'Tema de Pernambuco, com dois repertórios nordestinos (Graciliano Ramos e Josué de Castro).',
    'Usa a expressão "convivência com o semiárido", vocabulário atual sobre o tema.',
    'O D1 trata da infraestrutura; o D2, da forma como o Estado age.',
    'A proposta tem obras e apoio ao agricultor, um para cada argumento.'
  ]
},
{
  id:'m29', curto:'Crimes ambientais',
  tema:'Os desafios para combater os crimes ambientais',
  tipo:'Tema de "desafios" → dois obstáculos',
  p:[
    [
      '{r}O artigo 225 da Constituição Federal de 1988 garante a todos',
      'o direito ao meio ambiente ecologicamente equilibrado{/}. Contudo,',
      'desmatamentos e queimadas ilegais persistem no Brasil, {t}sobretudo pela',
      'fiscalização insuficiente e pela busca por lucro imediato{/}.'
    ],[
      'Em primeiro lugar, a fiscalização não acompanha o tamanho do país.',
      'Grandes áreas de mata são vigiadas por poucos agentes, e muitas multas',
      'aplicadas nunca são pagas. {r}A Lei de Crimes Ambientais, de 1998,',
      'prevê sanções penais e administrativas para essas condutas{/}, mas, sem',
      'presença do Estado, o infrator aposta na impunidade, de modo que',
      'florestas e rios continuam sendo destruídos.'
    ],[
      'Além disso, o lucro imediato estimula a destruição. Madeira ilegal,',
      'garimpo e tráfico de animais movimentam muito dinheiro e atraem o crime',
      'organizado. {r}A Agenda 2030 da ONU, no Objetivo 15, pede medidas urgentes',
      'contra o tráfico de espécies protegidas{/}. No entanto, enquanto destruir',
      'for mais lucrativo do que arriscado, quadrilhas seguirão devastando matas',
      'e rios, com efeitos que atingem também a vida nas cidades.'
    ],[
      'Portanto, proteger o meio ambiente é uma questão de segurança. Para',
      'isso, {p}os governos devem ampliar o policiamento ambiental e o uso de',
      'satélites e drones, além da educação ambiental nas escolas, a fim de',
      'punir os infratores e preservar a natureza para as próximas gerações{/}.'
    ]
  ],
  notas:[
    'Abre com o artigo da Constituição dedicado ao meio ambiente.',
    'O D1 trata da fiscalização; o D2, do lucro do crime, com um objetivo da ONU contra o tráfico de espécies.',
    'O fechamento do D2 aproxima o problema do leitor urbano ("a vida nas cidades").',
    'A proposta inclui o policiamento ambiental, papel da própria PM.'
  ]
},
{
  id:'m30', curto:'Violência e desigualdade',
  tema:'A violência urbana e a desigualdade social',
  tipo:'Tema de relação → duas causas',
  p:[
    [
      '{r}O geógrafo Milton Santos usou a expressão "cidadania mutilada" para',
      'descrever quem tem direitos apenas no papel{/}. Nas periferias brasileiras,',
      'essa realidade alimenta a violência, {t}sobretudo pela exclusão dos',
      'jovens e pela ausência de serviços públicos nesses territórios{/}.'
    ],[
      'Em primeiro lugar, a exclusão deixa os jovens sem perspectiva.',
      'Escolas precárias, falta de emprego e ausência de lazer reduzem as',
      'oportunidades de quem nasce nas periferias. {r}Segundo o Atlas da Violência,',
      'quase metade das vítimas de homicídio no país tem entre 15 e 29 anos{/}, o',
      'que mostra que a desigualdade expõe essa parcela da população tanto ao',
      'aliciamento do crime quanto ao risco de morte precoce.'
    ],[
      'Além disso, a ausência do Estado abre espaço para o crime.',
      'Em bairros sem saneamento, iluminação e policiamento regular, grupos',
      'criminosos impõem regras e cobram "taxas" dos moradores. {r}Para Émile',
      'Durkheim, quando as normas perdem força, instala-se a anomia{/}. Sob',
      'essa ótica, o vazio deixado pelo poder público é ocupado pela',
      'violência, de modo que a comunidade vive sob medo constante.'
    ],[
      'Portanto, reduzir a desigualdade é também reduzir a violência. Para',
      'isso, {p}os governos devem levar escolas, empregos e policiamento',
      'comunitário às periferias, por meio de políticas integradas, a fim de',
      'devolver a esses territórios a presença do Estado e a cidadania plena{/}.'
    ]
  ],
  notas:[
    'Não diz que "pobreza gera criminoso": diz que a exclusão aumenta a vulnerabilidade.',
    'O D1 trata das pessoas (jovens); o D2, do território (bairros sem Estado).',
    'A conclusão retoma o conceito da introdução ("cidadania plena" × "cidadania mutilada").',
    'A proposta junta política social e policiamento comunitário.'
  ]
},
{
  id:'m31', curto:'Violência entre torcidas',
  tema:'A violência entre torcidas organizadas',
  tipo:'Tema de problema → duas causas',
  p:[
    [
      '{r}A Lei Geral do Esporte, de 2023, manteve como crime promover tumulto',
      'e praticar violência em eventos esportivos{/}. Ainda assim, confrontos',
      'entre torcidas persistem, {t}sobretudo pela rivalidade transformada em',
      'ódio e pela punição insuficiente dos agressores{/}.'
    ],[
      'Em primeiro lugar, a rivalidade esportiva vira ódio entre grupos.',
      'O pertencimento à torcida passa a definir a identidade do jovem, e o',
      'rival se torna inimigo. {r}Para Thomas Hobbes, sem a força do Estado,',
      'os homens tendem à "guerra de todos contra todos"{/}, e é o que ocorre',
      'quando brigas são combinadas pelas redes sociais longe dos estádios,',
      'atingindo inclusive torcedores comuns e moradores.'
    ],[
      'Além disso, os agressores raramente são punidos. Em meio à multidão,',
      'é difícil identificar quem começou a briga, e muitos banidos voltam',
      'aos estádios sem fiscalização. {r}Segundo a Teoria das Janelas',
      'Quebradas, a desordem não corrigida estimula delitos maiores{/}. Logo,',
      'a tolerância com pequenas agressões abre caminho para confrontos',
      'graves a cada clássico.'
    ],[
      'Portanto, é preciso devolver a paz aos estádios. Para isso, {p}as',
      'polícias e os clubes devem identificar os torcedores na entrada e',
      'usar inteligência para impedir brigas combinadas, a fim de punir os',
      'violentos e proteger quem vai ao estádio para torcer{/}.'
    ]
  ],
  notas:[
    'Fala da minoria violenta, e não das torcidas em geral.',
    'O D1 explica a origem do ódio; o D2, por que ele não é contido.',
    'A Teoria das Janelas Quebradas é usada no contexto certo: pequenas desordens toleradas.',
    'A proposta é técnica (identificação e inteligência), dentro da atuação policial.'
  ]
},
{
  id:'m32', curto:'Pessoas desaparecidas',
  tema:'Os desafios na busca por pessoas desaparecidas',
  tipo:'Tema de "desafios" → dois obstáculos',
  p:[
    [
      '{r}A Lei 13.812, de 2019, determina que a busca por pessoas',
      'desaparecidas seja prioridade com caráter de urgência{/}. Na prática,',
      'muitas famílias seguem sem respostas, {t}sobretudo pela demora em',
      'comunicar o desaparecimento e pela falta de integração dos órgãos{/}.'
    ],[
      'Em primeiro lugar, ainda há demora no registro da ocorrência.',
      'Muitas famílias acreditam no mito de que é preciso esperar 24 horas',
      'para procurar a polícia. {r}O Estatuto da Criança e do Adolescente,',
      'porém, determina que o desaparecimento seja investigado de imediato{/}.',
      'Nesse sentido, as primeiras horas são decisivas para localizar',
      'crianças e idosos, e cada atraso reduz as chances de um reencontro.'
    ],[
      'Além disso, os órgãos públicos ainda trabalham de forma isolada.',
      'Polícias, hospitais, abrigos e institutos de medicina legal (IML) nem',
      'sempre compartilham informações, e uma pessoa pode estar internada ou sem',
      'identificação em outro município. {r}A Lei 13.812 criou um cadastro nacional',
      'de desaparecidos{/}, mas, sem alimentação constante, ele perde eficácia, de',
      'modo que buscas se arrastam por anos.'
    ],[
      'Portanto, é preciso agilizar a busca por desaparecidos. Para isso,',
      '{p}o Governo Federal deve integrar o cadastro nacional a polícias,',
      'hospitais e IML, além de divulgar que o registro é imediato, a fim',
      'de devolver respostas e esperança às famílias{/}.'
    ]
  ],
  notas:[
    'Desfaz um mito comum (esperar 24 horas), o que mostra conhecimento da atividade policial.',
    'Cada desenvolvimento usa uma base legal diferente: o ECA e o cadastro nacional.',
    'O D2 descreve um caso concreto (pessoa internada em outro município) para explicar a falta de integração.',
    'A proposta responde aos dois argumentos: integração de dados e divulgação do registro imediato.'
  ]
},
{
  id:'m33', curto:'Suicídio entre jovens',
  tema:'A prevenção ao suicídio entre jovens',
  tipo:'Tema de prevenção → dois fatores de risco',
  p:[
    [
      '{r}A Lei 13.819, de 2019, criou a Política Nacional de Prevenção da',
      'Automutilação e do Suicídio{/}. Entre os jovens, essa prevenção exige',
      'atenção, {t}sobretudo pelo tabu em falar sobre saúde mental e pela',
      'pressão intensificada pelas redes sociais{/}.'
    ],[
      'Em primeiro lugar, o silêncio impede que o sofrimento seja notado.',
      'Em muitas famílias, tristeza profunda e isolamento são vistos como',
      '"frescura" ou fase passageira. {r}A campanha Setembro Amarelo mostra',
      'que falar sobre o tema salva vidas{/}. Nesse sentido, quando pais e',
      'professores não sabem reconhecer sinais de alerta, o jovem deixa de',
      'receber ajuda no momento em que mais precisa dela.'
    ],[
      'Além disso, as redes sociais ampliam a pressão sobre os jovens.',
      'A comparação constante com vidas aparentemente perfeitas e os ataques',
      'virtuais afetam a autoestima. {r}Para o filósofo Byung-Chul Han, a',
      'sociedade do desempenho produz sujeitos esgotados e deprimidos{/}.',
      'Sob essa ótica, o adolescente cobrado por padrões inalcançáveis',
      'sente-se fracassado, o que agrava quadros de ansiedade e depressão.'
    ],[
      'Portanto, prevenir o suicídio entre jovens é responsabilidade',
      'de todos. Para isso, {p}as escolas devem contar com psicólogos e treinar',
      'professores, além de divulgar o Centro de Valorização da Vida (CVV), a',
      'fim de acolher quem sofre e garantir ajuda antes que seja tarde{/}.'
    ]
  ],
  notas:[
    'Tema sensível: o texto fala de prevenção e acolhimento, sem descrever métodos.',
    'O D1 trata do ambiente próximo (família e escola); o D2, do ambiente virtual.',
    'Setembro Amarelo e Byung-Chul Han são usados como prova, com explicação.',
    'A proposta cita um canal real de ajuda (CVV, 188).'
  ]
},
{
  id:'m34', curto:'LGBTfobia',
  tema:'O combate à LGBTfobia no Brasil',
  tipo:'Tema de problema → duas causas',
  p:[
    [
      '{r}Em 2019, o Supremo Tribunal Federal decidiu que a homofobia e a',
      'transfobia devem ser punidas como crimes de racismo{/}. Mesmo assim,',
      'a violência contra pessoas LGBTQIA+ persiste, {t}sobretudo pelo',
      'preconceito naturalizado e pela subnotificação dos crimes{/}.'
    ],[
      'Em primeiro lugar, o preconceito ainda é tratado como normal.',
      'Piadas, exclusão familiar e discursos de ódio nas redes sociais',
      'reforçam a ideia de que essas pessoas valem menos. {r}A Declaração',
      'Universal dos Direitos Humanos afirma que todos nascem livres e iguais',
      'em dignidade e direitos{/}, mas, quando a discriminação é aceita, ela',
      'abre caminho para agressões físicas e até assassinatos.'
    ],[
      'Além disso, muitos crimes nem chegam às estatísticas. Por medo de',
      'nova violência ou de exposição, vítimas deixam de denunciar, e muitos',
      'registros não indicam a motivação do crime. {r}Para Norberto Bobbio, o',
      'desafio atual dos direitos humanos não é justificá-los, mas protegê-los{/}.',
      'Nesse sentido, não há como proteger quem nem aparece nos dados, de modo',
      'que faltam políticas públicas para enfrentar o problema.'
    ],[
      'Portanto, é necessário combater a LGBTfobia. Para isso, {p}as polícias',
      'devem capacitar agentes para registrar a motivação dos crimes, e as',
      'escolas devem trabalhar o respeito à diversidade, a fim de garantir',
      'segurança e dignidade a todos os cidadãos{/}.'
    ]
  ],
  notas:[
    'Linguagem respeitosa e técnica, sem opinião moral ou religiosa sobre ninguém.',
    'A introdução usa uma decisão do STF, repertório jurídico forte.',
    'O D2 explica a subnotificação, ponto que liga o tema ao trabalho policial (registro de ocorrência).',
    'A proposta envolve a polícia e a escola.'
  ]
},
{
  id:'m35', curto:'Intolerância religiosa',
  tema:'O combate à intolerância religiosa',
  tipo:'Tema de problema → duas causas',
  p:[
    [
      '{r}A Constituição Federal de 1988 garante, no artigo 5º, que é',
      'inviolável a liberdade de consciência e de crença{/}. Ainda assim, a',
      'intolerância religiosa persiste no Brasil, {t}sobretudo pelo desconhecimento',
      'das outras crenças e pela impunidade dos ataques{/}.'
    ],[
      'Em primeiro lugar, o desconhecimento alimenta o preconceito.',
      'Religiões de matriz africana, como o candomblé e a umbanda, são',
      'frequentemente associadas a estereótipos negativos, o que revela',
      'também a força do racismo. {r}A Declaração Universal dos Direitos',
      'Humanos garante a liberdade de manifestar a própria religião{/}, mas',
      'essa garantia perde força quando o diferente é visto como ameaça.'
    ],[
      'Além disso, os ataques raramente são punidos. Terreiros depredados,',
      'ofensas e agressões muitas vezes não são registrados como crime de',
      'intolerância. {r}A Lei 7.716, de 1989, pune a discriminação por',
      'religião{/}, mas a falta de investigação faz com que a lei pareça',
      'distante, de modo que os agressores se sentem livres para repetir',
      'os ataques.'
    ],[
      'Portanto, a liberdade religiosa precisa ser protegida. Para isso,',
      '{p}as escolas devem abordar a diversidade de crenças, e as polícias',
      'devem investigar com prioridade os crimes de intolerância, a fim de',
      'garantir a todos o direito de professar sua fé em paz{/}.'
    ]
  ],
  notas:[
    'Não defende nem ataca nenhuma religião: o foco é a liberdade de crença.',
    'O D1 liga a intolerância ao racismo, mostrando relação entre temas.',
    'O D2 usa a lei de 1989, que também pune a discriminação por religião.',
    'A proposta tem prevenção (escola) e repressão (investigação).'
  ]
},
{
  id:'m36', curto:'Trabalho escravo',
  tema:'O trabalho análogo à escravidão no Brasil contemporâneo',
  tipo:'Tema de problema → duas causas',
  p:[
    [
      '{r}A Lei Áurea aboliu a escravidão no Brasil em 1888{/}. Mais de um século',
      'depois, porém, trabalhadores ainda são submetidos a condições degradantes,',
      '{t}sobretudo pela vulnerabilidade social das vítimas e pela busca de lucro',
      'sem fiscalização eficiente{/}.'
    ],[
      'Em primeiro lugar, a pobreza torna os trabalhadores vulneráveis.',
      'Pessoas com baixa escolaridade aceitam falsas promessas de emprego e',
      'acabam presas a dívidas com o patrão. {r}O artigo 149 do Código Penal',
      'considera crime submeter alguém a jornada exaustiva, condições',
      'degradantes ou restrição de locomoção por dívida{/}. Assim, a escravidão',
      'moderna não depende de correntes, mas da falta de alternativas.'
    ],[
      'Além disso, a fiscalização não alcança toda a cadeia produtiva.',
      'Fazendas, carvoarias, oficinas de costura e até trabalhos domésticos',
      'escondem casos que só são descobertos por denúncias. {r}Para Kant, o',
      'ser humano deve ser tratado como fim, e nunca apenas como meio{/}.',
      'Nesse sentido, quem lucra com a exploração trata pessoas como',
      'mercadoria, e a impunidade estimula a repetição do crime.'
    ],[
      'Portanto, é urgente erradicar o trabalho escravo. Para isso, {p}os',
      'auditores do trabalho, com apoio policial, devem ampliar as',
      'fiscalizações e divulgar a "Lista Suja" de empregadores, a fim de',
      'punir os exploradores e libertar os trabalhadores{/}.'
    ]
  ],
  notas:[
    'A abertura histórica (1888) cria contraste com a realidade atual.',
    'O D1 explica o que caracteriza a escravidão moderna, segundo o Código Penal.',
    'O D2 usa Kant para mostrar por que a exploração fere a dignidade.',
    'A proposta cita um instrumento real de combate (a "Lista Suja").'
  ]
},
{
  id:'m37', curto:'Trabalho infantil',
  tema:'O trabalho infantil no Brasil',
  tipo:'Tema de problema → duas causas',
  p:[
    [
      '{r}A Constituição Federal de 1988 proíbe qualquer trabalho a menores',
      'de 16 anos, salvo na condição de aprendiz, a partir dos 14{/}. Ainda assim,',
      'o trabalho infantil persiste no país, {t}sobretudo pela pobreza das famílias',
      'e pela ideia de que "trabalhar cedo forma o caráter"{/}.'
    ],[
      'Em primeiro lugar, a pobreza empurra crianças para o trabalho.',
      'Em famílias de baixa renda, o dinheiro ganho por crianças nas ruas, nas',
      'feiras ou no campo complementa o orçamento doméstico. {r}Em "Capitães da',
      'Areia", Jorge Amado retrata meninos que sobrevivem sem proteção nas ruas',
      'de Salvador{/}, e essa realidade se repete quando a escola é trocada pela',
      'renda imediata, o que perpetua a pobreza.'
    ],[
      'Além disso, a cultura brasileira ainda naturaliza essa exploração.',
      'Muitos adultos acreditam que trabalhar cedo afasta a criança das',
      'drogas, sem perceber os danos à saúde e aos estudos. {r}O Estatuto da',
      'Criança e do Adolescente garante o direito de brincar, estudar e se',
      'desenvolver{/}. Nesse sentido, a exploração rouba a infância e reduz',
      'as chances de um futuro digno.'
    ],[
      'Portanto, é preciso erradicar o trabalho infantil. Para isso, {p}o',
      'governo deve ampliar a transferência de renda condicionada à frequência',
      'escolar e as inspeções dos auditores fiscais, a fim de garantir que lugar',
      'de criança seja na escola{/}.'
    ]
  ],
  notas:[
    'A introdução diferencia o trabalho infantil (proibido) da aprendizagem legal.',
    'O D1 trata da causa econômica; o D2, da causa cultural.',
    'O fechamento do D1 mostra o ciclo: trabalho infantil gera mais pobreza.',
    'A proposta ataca a causa econômica (renda) e exige frequência escolar.'
  ]
},
{
  id:'m38', curto:'População de rua',
  tema:'A população em situação de rua no Brasil',
  tipo:'Tema de problema → duas causas',
  p:[
    [
      '{r}A Constituição Federal de 1988 inclui, no artigo 6º, a moradia entre',
      'os direitos sociais{/}. Contudo, cresce o número de pessoas em situação de',
      'rua nas grandes cidades, {t}sobretudo pela crise habitacional e de renda e',
      'pela falta de acolhimento contínuo{/}.'
    ],[
      'Em primeiro lugar, a falta de renda e de um lar leva muitos às ruas.',
      'Desemprego, aluguéis caros e o rompimento de vínculos familiares deixam',
      'pessoas sem alternativa. {r}Como mostra Gilberto Dimenstein em "O Cidadão de',
      'Papel", muitos direitos existem apenas na lei{/}. Sob essa ótica, quem dorme',
      'nas calçadas é a face mais visível da distância entre o que a lei garante',
      'e o que o Estado entrega.'
    ],[
      'Além disso, o acolhimento oferecido é insuficiente e temporário.',
      'Faltam vagas em abrigos, e muitos não aceitam animais, casais ou',
      'pertences, o que afasta quem precisa. {r}Desde 2009, uma política',
      'nacional prevê saúde, moradia e trabalho para essa população{/}, mas,',
      'sem tratamento para dependência química e saúde mental, muitas',
      'pessoas voltam às ruas logo depois de acolhidas.'
    ],[
      'Portanto, é preciso garantir dignidade a quem vive nas ruas. Para',
      'isso, {p}os municípios devem ampliar abrigos e programas de moradia,',
      'com acompanhamento de saúde e qualificação profissional, a fim de',
      'oferecer uma saída real das ruas{/}.'
    ]
  ],
  notas:[
    'Trata o tema como questão social e de direitos, sem associar essas pessoas ao crime.',
    'O D1 explica como a pessoa chega à rua; o D2, por que ela não consegue sair.',
    'O D2 traz detalhes concretos dos abrigos (animais, casais, pertences), o que dá informatividade.',
    'A proposta combina moradia, saúde e trabalho.'
  ]
},
{
  id:'m39', curto:'Fome',
  tema:'O combate à fome e à insegurança alimentar no Brasil',
  tipo:'Tema de problema → duas causas',
  p:[
    [
      '{r}Em "Geografia da Fome", o pernambucano Josué de Castro mostrou que',
      'a fome é produto de escolhas sociais, e não da natureza{/}. Décadas',
      'depois, ela ainda atinge brasileiros, {t}sobretudo pela desigualdade',
      'de renda e pelo desperdício de alimentos{/}.'
    ],[
      'Em primeiro lugar, a desigualdade impede o acesso à comida. O Brasil',
      'é um dos maiores produtores de alimentos do mundo, mas milhões de famílias',
      'não têm renda para comprá-los. {r}O país saiu do Mapa da Fome da ONU em',
      '2014 e voltou a ele anos depois{/}. Isso mostra que, sem emprego e políticas',
      'contínuas, a conquista não se sustenta, e a mesa vazia volta à rotina dos',
      'mais pobres.'
    ],[
      'Além disso, o desperdício agrava a insegurança alimentar.',
      'Muitos alimentos se perdem na colheita, no transporte e nos',
      'supermercados, enquanto pessoas passam fome a poucos metros. {r}A',
      'Constituição Federal de 1988 inclui a alimentação entre os direitos',
      'sociais, no artigo 6º{/}. Nesse sentido, desperdiçar comida em um país com',
      'fome é negar esse direito a quem mais precisa dele.'
    ],[
      'Portanto, acabar com a fome exige ação permanente. Para isso, {p}o',
      'governo deve manter a transferência de renda e a alimentação escolar',
      'e apoiar bancos de alimentos, a fim de garantir comida na mesa de',
      'todos os brasileiros{/}.'
    ]
  ],
  notas:[
    'Repertório pernambucano clássico, citado com a obra e a ideia central.',
    'A tese desfaz um senso comum: a fome não é falta de produção.',
    'O D1 usa um fato histórico recente (Mapa da Fome) para mostrar que a conquista não é permanente.',
    'A proposta responde aos dois argumentos: renda e combate ao desperdício.'
  ]
},
{
  id:'m40', curto:'Pessoa com deficiência',
  tema:'A inclusão da pessoa com deficiência na sociedade brasileira',
  tipo:'Tema de problema → dois obstáculos',
  p:[
    [
      '{r}O Estatuto da Pessoa com Deficiência, de 2015, assegura direitos',
      'como acessibilidade, educação inclusiva e trabalho{/}. Na prática, a',
      'inclusão ainda é limitada, {t}sobretudo pelas barreiras físicas e de',
      'comunicação e pelo preconceito conhecido como capacitismo{/}.'
    ],[
      'Em primeiro lugar, as barreiras impedem o exercício de direitos.',
      'Calçadas irregulares, ônibus sem elevador e a falta de intérpretes de',
      'Libras dificultam o acesso à escola, ao trabalho e aos serviços. {r}O artigo',
      '5º da Constituição Federal de 1988 garante a igualdade de todos perante',
      'a lei{/}, mas, sem acessibilidade, essa igualdade fica no papel, de modo que',
      'muitas pessoas deixam de sair de casa.'
    ],[
      'Além disso, o capacitismo limita oportunidades. Muitos ainda duvidam',
      'da capacidade da pessoa com deficiência e a tratam com pena ou',
      'exclusão. {r}A Lei de Cotas, de 1991, obriga empresas com cem ou mais',
      'empregados a reservar vagas para esses profissionais{/}, mas muitas',
      'não cumprem a cota, o que reforça a exclusão e reduz a autonomia',
      'dessas pessoas.'
    ],[
      'Portanto, incluir a pessoa com deficiência é dever de todos. Para',
      'isso, {p}o poder público deve fiscalizar a acessibilidade e o',
      'cumprimento das cotas, além de capacitar servidores em Libras, a fim',
      'de garantir autonomia e cidadania a essa população{/}.'
    ]
  ],
  notas:[
    'Usa os termos corretos: "pessoa com deficiência" e "capacitismo".',
    'O D1 trata das barreiras físicas; o D2, das barreiras de atitude.',
    'O D2 cita a Lei de Cotas com a regra exata (empresas com cem ou mais empregados).',
    'A proposta inclui capacitar servidores em Libras, o que vale também para a polícia.'
  ]
},
{
  id:'m41', curto:'Mobilidade urbana',
  tema:'Os desafios da mobilidade urbana nas grandes cidades',
  tipo:'Tema de "desafios" → dois obstáculos',
  p:[
    [
      '{r}Desde 2015, a Constituição Federal de 1988 inclui o transporte entre',
      'os direitos sociais{/}. Nas grandes cidades, porém, deslocar-se ainda é um',
      'desafio, {t}sobretudo pela priorização do transporte individual e pela baixa',
      'qualidade do transporte público{/}.'
    ],[
      'Em primeiro lugar, as cidades foram planejadas para o carro. O',
      'excesso de veículos provoca congestionamentos, poluição e acidentes.',
      '{r}A Política Nacional de Mobilidade Urbana, de 2012, determina que o',
      'transporte coletivo tenha prioridade sobre o individual{/}. Na prática,',
      'contudo, os automóveis ocupam a maior parte das vias, de modo que o',
      'trânsito se torna mais lento e mais perigoso.'
    ],[
      'Além disso, o serviço coletivo não atende bem à população. Ônibus',
      'lotados, atrasos e paradas sem iluminação tornam a viagem cansativa e',
      'insegura, principalmente à noite. {r}O geógrafo Milton Santos mostrou que',
      'o acesso à cidade é desigual entre ricos e pobres{/}. Nesse sentido, o',
      'trabalhador da periferia gasta horas no trajeto e fica mais exposto a',
      'assaltos, o que reduz sua qualidade de vida.'
    ],[
      'Portanto, a mobilidade urbana precisa ser repensada. Para isso, {p}as',
      'prefeituras devem ampliar faixas exclusivas de ônibus e ciclovias,',
      'com policiamento e iluminação nas paradas, a fim de garantir',
      'deslocamentos rápidos e seguros a todos{/}.'
    ]
  ],
  notas:[
    'A introdução lembra que o transporte é direito social desde 2015.',
    'O D1 usa a lei de mobilidade para mostrar a distância entre a regra e a rua.',
    'O D2 aproxima o tema da segurança pública (assaltos e paradas escuras).',
    'A proposta junta transporte e policiamento, um para cada argumento.'
  ]
},
{
  id:'m42', curto:'Maus-tratos a animais',
  tema:'O combate aos maus-tratos e ao abandono de animais',
  tipo:'Tema de problema → duas causas',
  p:[
    [
      '{r}O filósofo Immanuel Kant afirmou que quem é cruel com os animais',
      'endurece também no trato com as pessoas{/}. No Brasil, os maus-tratos',
      'persistem, {t}sobretudo pela visão do animal como objeto e pela',
      'fiscalização insuficiente{/}.'
    ],[
      'Em primeiro lugar, muitos ainda veem o animal como um objeto. Cães',
      'e gatos são comprados por impulso e abandonados quando adoecem, envelhecem',
      'ou dão trabalho. {r}A Lei Sansão, de 2020, elevou para até cinco anos de',
      'reclusão a pena por maus-tratos a esses animais{/}. Contudo, a mentalidade',
      'muda mais devagar do que a lei, de modo que o abandono segue comum nas',
      'ruas das cidades.'
    ],[
      'Além disso, a fiscalização e as denúncias são insuficientes.',
      'Muitos casos acontecem dentro de casas e quintais, longe dos olhos das',
      'autoridades. {r}O artigo 225 da Constituição Federal de 1988 veda práticas',
      'que submetam os animais a crueldade{/}. Nesse sentido, sem canais de denúncia',
      'conhecidos e sem equipes para atender, a lei não chega a quem precisa de',
      'proteção.'
    ],[
      'Portanto, é preciso combater os maus-tratos a animais. Para isso, {p}os',
      'municípios devem ampliar castração e adoção responsável, e o policiamento',
      'ambiental deve atender às denúncias, a fim de proteger esses seres e',
      'construir uma sociedade menos violenta{/}.'
    ]
  ],
  notas:[
    'A citação de Kant liga o tema à violência entre pessoas, aproximando-o da segurança pública.',
    'O D1 trata da mentalidade; o D2, da fiscalização.',
    'Usa duas bases legais: a Lei Sansão e o art. 225 da Constituição.',
    'A conclusão retoma Kant ("uma sociedade menos violenta"), fechando o texto em círculo.'
  ]
},
{
  id:'m56', aula:'03/10', curto:'Feminicídio: Estado e sociedade',
  tema:'A responsabilidade do Estado e da sociedade na prevenção e combate ao feminicídio',
  tipo:'Tema com dois responsáveis → um desenvolvimento para cada um',
  p:[
    [
      '{r}A Constituição Federal de 1988 determina, no artigo 226, que o',
      'Estado crie mecanismos para coibir a violência no âmbito das relações',
      'familiares{/}. Contudo, o feminicídio persiste no Brasil, e combatê-lo {t}exige',
      'que o Estado garanta proteção efetiva e que a sociedade rompa o silêncio{/}.'
    ],[
      'Em primeiro lugar, cabe ao Estado tornar a lei uma proteção real.',
      '{r}A Lei 14.994, de 2024, tornou o feminicídio crime autônomo, com pena',
      'de 20 a 40 anos{/}, mas a punição chega depois da morte. Nesse sentido,',
      'medidas protetivas sem fiscalização, poucas delegacias especializadas',
      'e falta de abrigos deixam a vítima exposta, de modo que muitas mortes',
      'ocorrem depois de denúncias que não foram acompanhadas.'
    ],[
      'Além disso, a sociedade precisa abandonar a cultura do silêncio. O',
      'ditado "em briga de marido e mulher, ninguém mete a colher" ainda',
      'faz vizinhos, colegas e familiares ignorarem sinais de agressão.',
      '{r}Segundo Pierre Bourdieu, a violência simbólica é a dominação aceita',
      'como natural pelos costumes{/}. Sob essa ótica, quem se cala diante do',
      'abuso ajuda a manter o ciclo que termina no feminicídio.'
    ],[
      'Portanto, Estado e sociedade devem agir juntos. Para isso, {p}o',
      'governo deve fiscalizar as medidas protetivas e ampliar a rede de',
      'acolhimento, e a população deve denunciar pelo Ligue 180, a fim de',
      'interromper a violência antes que ela se torne fatal{/}.'
    ]
  ],
  notas:[
    'O tema nomeia dois responsáveis, e o texto dá um desenvolvimento a cada um: o D1 trata do Estado; o D2, da sociedade. Falar só de um deles tangenciaria o tema.',
    'O artigo 226 da Constituição é um repertório preciso: impõe ao próprio Estado o dever de coibir a violência familiar.',
    'O D1 reconhece o avanço da lei (pena de 20 a 40 anos), mas mostra que punir depois da morte não basta: é preciso prevenir.',
    'O D2 desmonta um ditado popular, e a proposta dá uma tarefa a cada responsável, com um canal real de denúncia (Ligue 180).'
  ]
},
// ---------- Temas trabalhados nas aulas do curso (Instituto AOCP, PMPE 2027) ----------
{
  id:'m57', aula:'03/10', curto:'Tecnologia e redes sociais',
  tema:'O papel da tecnologia e das redes sociais na prevenção e combate à violência urbana',
  tipo:'Tema de aula · "papel" pede o potencial e os limites',
  p:[
    [
      '{r}A Constituição Federal de 1988 define a segurança pública como "dever',
      'do Estado, direito e responsabilidade de todos"{/}. Nessa tarefa coletiva, a',
      'tecnologia e as redes sociais {t}são aliadas contra a violência urbana, desde',
      'que riscos como a desinformação e a violação da privacidade sejam controlados{/}.'
    ],[
      'Em primeiro lugar, a tecnologia amplia a prevenção. Sistemas de',
      'mapeamento da mancha criminal indicam os locais e horários de maior',
      'incidência de delitos, o que otimiza o efetivo policial. {r}Em Pernambuco,',
      'o Pacto pela Vida mostrou que a gestão baseada em dados contribui para',
      'reduzir homicídios{/}. Já as redes sociais e os canais digitais de denúncia',
      'aproximam a população da polícia, transformando cada cidadão em aliado.'
    ],[
      'Por outro lado, o uso inadequado dessas ferramentas gera riscos.',
      'Nas redes, boatos sobre supostos criminosos já levaram inocentes a',
      'linchamentos, numa lógica de "justiça com as próprias mãos". {r}A Lei Geral',
      'de Proteção de Dados exige transparência no uso de informações pessoais{/},',
      'cuidado indispensável quando o reconhecimento facial em massa pode errar',
      'e reproduzir vieses contra pessoas negras.'
    ],[
      'Portanto, o uso da tecnologia na segurança exige responsabilidade.',
      'Para isso, {p}o Governo do Estado deve ampliar o videomonitoramento e os',
      'canais de denúncia, com proteção de dados e campanhas contra notícias',
      'falsas, a fim de prevenir crimes sem violar direitos{/}.'
    ]
  ],
  notas:[
    'Tema trabalhado em aula (Instituto AOCP, PMPE 2027). A palavra "papel" pede os dois lados: o potencial e os limites, como foi discutido em sala.',
    'A introdução destaca a "responsabilidade de todos" do artigo 144, o que justifica falar das redes sociais, isto é, da sociedade participando.',
    'O D1 traz o potencial (mancha criminal, gestão por dados, redes sociais e canais de denúncia); o D2, os riscos apontados na aula: notícias falsas, "justiça com as próprias mãos", privacidade e vieses algorítmicos.',
    'A proposta une tecnologia e proteção de direitos, sem demonizar as redes.'
  ]
},
{
  id:'m58', aula:'03/10', curto:'Violência doméstica e medidas protetivas',
  tema:'Os desafios para o enfrentamento da violência doméstica e a garantia da efetividade das medidas protetivas',
  tipo:'Tema de aula · dois desafios: fiscalização das medidas e acolhimento',
  p:[
    [
      '{r}A Lei Maria da Penha, de 2006, criou medidas protetivas de urgência',
      'para afastar o agressor e proteger a vítima{/}. No entanto, a violência',
      'doméstica persiste, {t}não pela falta de lei, mas pela fiscalização frágil',
      'dessas medidas e pela ausência de acolhimento às mulheres{/}.'
    ],[
      'Em primeiro lugar, as medidas protetivas nem sempre saem do',
      'papel. {r}Desde 2018, descumpri-las é crime, previsto no artigo 24-A da Lei',
      'Maria da Penha{/}. Na prática, porém, poucas cidades contam com patrulhas',
      'especializadas para visitar as vítimas e monitorar os agressores, de modo',
      'que a ordem judicial vira apenas um documento. Assim, a vítima continua',
      'exposta, e o ciclo de agressões pode terminar em feminicídio.'
    ],[
      'Além disso, falta uma rede de acolhimento que permita à mulher',
      'recomeçar. {r}Segundo o Anuário Brasileiro de Segurança Pública, a maior',
      'parte dos feminicídios ocorre dentro de casa e é cometida por parceiros',
      'ou ex-parceiros{/}. Mesmo assim, muitas mulheres deixam de denunciar por',
      'medo ou dependência financeira e, sem abrigo nem atendimento psicológico,',
      'permanecem no lar violento, o que perpetua as agressões.'
    ],[
      'Portanto, as medidas protetivas precisam ser efetivas. Para isso,',
      '{p}os estados devem ampliar as Patrulhas Maria da Penha, o monitoramento dos',
      'agressores e os abrigos, e o Judiciário deve agilizar as medidas, a fim',
      'de proteger a vítima a tempo{/}.'
    ]
  ],
  notas:[
    'Tema trabalhado em aula. A tese segue a ideia central discutida em sala: a violência não persiste pela falta de lei, mas pela ineficácia da rede de proteção.',
    'O D1 cita o crime de descumprimento de medida protetiva (art. 24-A), repertório jurídico preciso e ligado à atuação policial.',
    'O D2 usa um dado do Anuário que também aparece nos textos motivadores da aula e explica por que a vítima não sai do ciclo.',
    'A proposta responde aos dois argumentos e tem dois agentes, como sugerido em aula: o Executivo (patrulhas, monitoramento e abrigos) e o Judiciário (celeridade).'
  ]
},
{
  id:'m59', aula:'10/10', curto:'Era digital e segurança da informação',
  tema:'Os desafios da segurança pública na era digital: crimes cibernéticos e segurança da informação',
  tipo:'Tema de aula · dois desafios: polícias defasadas e usuários vulneráveis',
  p:[
    [
      '{r}Em 2023, o Brasil promulgou a Convenção de Budapeste, tratado',
      'de cooperação internacional contra o crime cibernético{/}. Ainda assim,',
      'a segurança pública enfrenta desafios na era digital, {t}sobretudo pela',
      'defasagem tecnológica das polícias e pela vulnerabilidade dos usuários{/}.'
    ],[
      'Em primeiro lugar, as polícias ainda não acompanham a velocidade',
      'do crime virtual. Golpes, extorsões e roubos de dados são praticados de',
      'outros estados ou países, mas faltam delegacias especializadas, peritos e',
      'equipamentos para rastrear os autores. {r}Embora a Lei 14.155, de 2021, tenha',
      'endurecido as penas das fraudes eletrônicas{/}, a punição continua rara, de',
      'modo que a sensação de impunidade estimula novos ataques.'
    ],[
      'Além disso, a falta de educação digital torna o cidadão o elo mais',
      'frágil da segurança da informação. Criminosos usam a engenharia social,',
      'isto é, a manipulação psicológica, para obter senhas e dados bancários',
      'com mensagens e ligações falsas. {r}O Marco Civil da Internet prevê que o',
      'ensino inclua a capacitação para o uso seguro da rede{/}, mas essa orientação',
      'raramente chega à população.'
    ],[
      'Portanto, a segurança na era digital exige estrutura e prevenção.',
      'Para isso, {p}a União e os estados devem criar delegacias especializadas em',
      'crimes virtuais e fazer campanhas de orientação com bancos e escolas, a',
      'fim de punir os criminosos e proteger os dados da população{/}.'
    ]
  ],
  notas:[
    'Tema trabalhado em aula. O D1 segue os textos motivadores: os crimes virtuais "não conhecem fronteiras físicas", e as polícias precisam se modernizar.',
    'A introdução usa a Convenção de Budapeste, repertório atual e específico do tema.',
    'O D2 explica o conceito de engenharia social antes de usá-lo e liga o tema à "vulnerabilidade humana" citada na proposta.',
    'A proposta responde aos dois desafios: estrutura para investigar e educação para prevenir.'
  ]
},
{
  id:'m60', aula:'17/10', curto:'Pessoa idosa: lei e segurança pública',
  tema:'A garantia de direitos e a proteção da pessoa idosa no Brasil: entre a previsão legal e os desafios da segurança pública',
  tipo:'Tema de aula · esqueleto 3: a lei garante, a realidade não cumpre',
  p:[
    [
      '{r}O artigo 230 da Constituição Federal de 1988 impõe à família, à',
      'sociedade e ao Estado o dever de amparar os idosos{/}. Contudo, a violência',
      'contra esse grupo persiste, {t}sobretudo pela subnotificação dos abusos e',
      'pela atuação ainda limitada da segurança pública{/}.'
    ],[
      'Em primeira análise, a violência contra o idoso é silenciosa.',
      '{r}Como mostra Gilberto Dimenstein em "O Cidadão de Papel", muitos direitos',
      'existem apenas na lei{/}. Nesse contexto, grande parte das agressões ocorre',
      'dentro de casa, praticada por filhos ou netos de quem a vítima depende,',
      'e o abuso financeiro raramente é denunciado. Assim, o problema fica',
      'invisível nas estatísticas.'
    ],[
      'Ademais, a segurança pública ainda atua pouco na proteção desse',
      'grupo. Presente no cotidiano das comunidades, o policiamento ostensivo',
      'poderia identificar sinais de abandono e maus-tratos, mas nem sempre',
      'é capacitado para isso. {r}O Estatuto da Pessoa Idosa tipifica como crime',
      'desviar bens ou rendimentos do idoso{/}. Logo, sem agentes preparados para',
      'reconhecer esses crimes, a lei continua no papel.'
    ],[
      'Depreende-se, portanto, a urgência de proteger a pessoa idosa.',
      'Para tanto, {p}cabe à Secretaria de Defesa Social capacitar policiais para',
      'identificar abusos e, com a assistência social, divulgar o Disque 100, a',
      'fim de garantir a efetividade da lei{/}.'
    ]
  ],
  notas:[
    'Tema trabalhado em aula, com o esqueleto 3: a lei assegura o direito, mas a realidade mostra a distância entre o texto legal e a prática.',
    'Repertórios sugeridos em sala: o artigo 230 da Constituição, o Estatuto da Pessoa Idosa e "O Cidadão de Papel".',
    'O D2 atende ao recorte "desafios da segurança pública": o policiamento poderia identificar os abusos cedo, mas precisa de capacitação, ideia que a proposta retoma.',
    'A conclusão usa o conector da aula ("Depreende-se, portanto") e um agente local (SDS).'
  ]
},
{
  id:'m61', aula:'24/10', curto:'Juventude e mercado de trabalho',
  tema:'Os desafios para a inserção digna e a profissionalização da juventude no mercado de trabalho brasileiro',
  tipo:'Tema de aula · dois desafios: precarização e falta de qualificação',
  p:[
    [
      '{r}O Estatuto da Juventude assegura ao jovem o direito à',
      'profissionalização, ao trabalho e à renda{/}. Contudo, a inserção digna da',
      'juventude no mercado enfrenta entraves, {t}como a precarização do trabalho',
      'e a falta de qualificação, que aproxima muitos jovens do crime{/}.'
    ],[
      'Primeiramente, a precarização atinge especialmente a juventude.',
      'Sem experiência, muitos só encontram vagas informais ou serviços por',
      'aplicativos, sem carteira assinada nem direitos previdenciários. {r}O',
      'sociólogo Ricardo Antunes chama esse processo de "uberização" do trabalho{/},',
      'marcado por jornadas longas e ganhos instáveis, o que deixa essa parcela',
      'da população sem proteção social e fere o Estatuto.'
    ],[
      'Ademais, a falta de qualificação limita as oportunidades. A evasão',
      'escolar e o acesso restrito a cursos técnicos afastam os jovens das',
      'funções que exigem formação. {r}Embora a Lei da Aprendizagem obrigue médias',
      'e grandes empresas a contratar aprendizes{/}, a oferta ainda é insuficiente',
      'diante da demanda. Assim, sem perspectiva de renda, parte da juventude',
      'torna-se alvo do aliciamento do tráfico, alimentando a violência urbana.'
    ],[
      'Portanto, urge mitigar tais desafios. {p}O Ministério do Trabalho, com',
      'o Sistema S, deve ampliar as vagas de aprendizagem e os cursos técnicos,',
      'além de fiscalizar as condições dos serviços por aplicativos, a fim de',
      'garantir renda digna e afastar os jovens do crime{/}.'
    ]
  ],
  notas:[
    'Tema trabalhado em aula. É um tema de trabalho, mas a aula orientou a ligar a falta de oportunidades à criminalidade, o que aproxima o texto da segurança pública.',
    'A introdução segue o esqueleto da aula: repertório legal (Estatuto da Juventude), apresentação do tema e duas teses.',
    'O D1 usa um sociólogo brasileiro e o conceito de "uberização", citado no texto motivador.',
    'O D2 cita a Lei da Aprendizagem e mostra a consequência para a segurança pública.'
  ]
},
{
  id:'m62', aula:'31/10', curto:'Aliciamento de crianças pelo crime',
  tema:'O aliciamento de crianças e adolescentes pelo crime organizado: a linha tênue entre a vulnerabilidade social e a ineficácia do ECA',
  tipo:'Tema de aula · "linha tênue entre X e Y": um desenvolvimento para cada lado',
  p:[
    [
      '{r}A Constituição Federal de 1988, no artigo 227, e o Estatuto da',
      'Criança e do Adolescente asseguram, em tese, a proteção integral de',
      'crianças e adolescentes{/}. Contudo, o aliciamento desse público pelo crime',
      'organizado expõe {t}a vulnerabilidade social e a ineficácia do Estatuto{/}.'
    ],[
      'Primordialmente, a vulnerabilidade social deixa crianças e',
      'adolescentes à mercê das facções. Sem escola de qualidade, lazer e',
      'acompanhamento familiar, muitos passam o dia nas ruas. {r}O documentário',
      '"Falcão – Meninos do Tráfico", de MV Bill e Celso Athayde, mostra jovens',
      'recrutados como vigias do tráfico{/}. Assim, o crime preenche o vácuo deixado',
      'pelo Estado, oferecendo dinheiro e pertencimento.'
    ],[
      'Ademais, a aplicação do Estatuto ainda é falha. {r}A lei pune, no',
      'artigo 244-B, o adulto que corrompe menor de 18 anos para a prática de',
      'crimes{/}, mas as facções colocam adolescentes inimputáveis na linha de',
      'frente, e os adultos que os comandam raramente são identificados. Isso',
      'eleva drasticamente a letalidade infantojuvenil e sobrecarrega um sistema',
      'socioeducativo que pouco consegue recuperar esses jovens.'
    ],[
      'Portanto, enfrentar essa realidade exige prevenção e repressão',
      'qualificada. {p}Cabe ao Governo do Estado ampliar as escolas em tempo',
      'integral e investigar os adultos que aliciam menores{/}. Só assim o Estatuto',
      'deixará de ser utopia legislativa para ser um escudo protetor.'
    ]
  ],
  notas:[
    'Tema trabalhado em aula. A expressão "linha tênue entre X e Y" pede um desenvolvimento para cada lado: vulnerabilidade social (D1) e ineficácia do ECA (D2).',
    'Repertórios sugeridos em sala: artigo 227 da Constituição, ECA e o documentário "Falcão – Meninos do Tráfico".',
    'O D2 cita o crime de corrupção de menores (art. 244-B) e explica como as facções usam a inimputabilidade, ponto destacado na aula.',
    'A conclusão usa o fecho do esqueleto da aula: o Estatuto deixa de ser "utopia legislativa" para ser "escudo protetor".'
  ]
},
{
  id:'m63', aula:'07/11', curto:'Crime organizado e sistema prisional',
  tema:'O avanço do crime organizado e a falência do sistema prisional brasileiro',
  tipo:'Tema de aula · relação de causa: prisões falidas fortalecem as facções',
  p:[
    [
      '{r}O Supremo Tribunal Federal reconheceu em 2015, e confirmou em',
      '2023, o "estado de coisas inconstitucional" das prisões brasileiras{/}.',
      'Essa falência favorece o avanço do crime organizado, {t}sobretudo pela',
      'superlotação dominada por facções e pela falta de ressocialização{/}.'
    ],[
      'Primordialmente, a superlotação entrega o controle dos presídios às',
      'facções. Sem separação por perfil, o preso de baixa periculosidade convive',
      'com líderes criminosos e, em busca de proteção, acaba recrutado. {r}Michel',
      'Foucault, em "Vigiar e Punir", já apontava que a prisão pode produzir',
      'delinquência{/}. Além disso, com celulares nas celas, as cadeias tornam-se',
      'escritórios do crime.'
    ],[
      'Ademais, a ausência de ressocialização mantém o ciclo criminoso.',
      '{r}Embora a Lei de Execução Penal preveja trabalho e estudo no cárcere{/},',
      'poucas unidades os oferecem, e o egresso encontra portas fechadas',
      'no mercado. Sem alternativas, muitos dependem da própria facção para',
      'sobreviver, o que eleva drasticamente a reincidência e garante novos',
      'membros ao crime organizado.'
    ],[
      'Portanto, o combate a essa realidade exige repressão qualificada.',
      '{p}Cabe aos governos estaduais separar os presos por perfil e bloquear',
      'as comunicações nas unidades, além de ampliar o trabalho e o estudo no',
      'cárcere{/}. Só assim as prisões deixarão de ser escritórios do crime.'
    ]
  ],
  notas:[
    'Tema trabalhado em aula. A introdução usa uma decisão do STF (ADPF 347), repertório forte e preciso para o tema.',
    'O D1 mostra como a superlotação vira recrutamento; o D2, como a falta de ressocialização alimenta a reincidência.',
    'Os dois desenvolvimentos ligam as duas partes do tema (crime organizado e sistema prisional), sem tratar só de uma delas.',
    'A proposta une repressão (bloqueio de comunicações, separação) e ressocialização, como pede a "repressão qualificada" do esqueleto da aula.'
  ]
},
{
  id:'m64', aula:'21/11', curto:'Espetacularização do crime pela mídia',
  tema:'A espetacularização do crime pela mídia brasileira e os limites éticos entre informação e entretenimento',
  tipo:'Tema de aula · a tensão entre direito à informação e lógica do entretenimento',
  p:[
    [
      '{r}A Constituição Federal de 1988 assegura a liberdade de informação,',
      'mas também protege a intimidade, a honra e a imagem das pessoas{/}. Contudo,',
      'a espetacularização do crime pela mídia ultrapassa esse limite, {t}sobretudo',
      'pela busca por audiência e pela fragilidade da autorregulação{/}.'
    ],[
      'Em primeiro plano, destaca-se a lógica comercial. {r}Em "Sobre a',
      'televisão", o sociólogo Pierre Bourdieu critica a pressão dos índices de',
      'audiência, que leva a mídia a privilegiar o sensacional{/}. Nesse sentido,',
      'programas policiais e produções de "true crime" transformam tragédias',
      'em produto, exploram o sofrimento das famílias e expõem vítimas, o que',
      'contribui para a banalização da violência.'
    ],[
      'Ademais, a fragilidade da autorregulação deixa a cobertura policial',
      'sem limites éticos. Suspeitos são apresentados como culpados antes de',
      'qualquer julgamento, em afronta à presunção de inocência, e detalhes de',
      'investigações são divulgados. {r}A Lei de Abuso de Autoridade pune o agente',
      'que constrange o preso a se exibir à curiosidade pública{/}, sinal de que a',
      'própria polícia deve resistir à pressão por espetáculo.'
    ],[
      'Portanto, informar sem transformar o crime em espetáculo é',
      'essencial. {p}Cabe aos veículos de comunicação fortalecer seus códigos de',
      'ética e às polícias adotar protocolos de divulgação que preservem vítimas',
      'e investigados, a fim de garantir informação responsável{/}.'
    ]
  ],
  notas:[
    'Tema trabalhado em aula. O texto desenvolve a "tensão" discutida em sala: direito à informação × lógica mercantil do entretenimento.',
    'Repertórios da aula: a Constituição e Pierre Bourdieu. A Lei de Abuso de Autoridade aproxima o tema do trabalho policial.',
    'O D2 desenvolve a segunda causa da tese (autorregulação frágil) e mostra as consequências apontadas na aula: julgamento antecipado e prejuízo à investigação.',
    'A conclusão defende o equilíbrio entre transparência e responsabilidade, sem pedir censura.'
  ]
},
// ---------- Segunda versão dos temas de chance alta (base = redação da versão 1) ----------
{
  id:'m43', base:'m1', curto:'Segurança pública',
  tema:'Os desafios da segurança pública no Brasil',
  tipo:'Versão 2 · outros dois desafios: integração e prevenção',
  p:[
    [
      '{r}O artigo 144 da Constituição Federal de 1988 define a segurança pública',
      'como "dever do Estado, direito e responsabilidade de todos"{/}. No Brasil,',
      'porém, a violência persiste, {t}sobretudo pela falta de integração entre as',
      'instituições e pelo foco excessivo na repressão, em vez da prevenção{/}.'
    ],[
      'Em primeiro lugar, os órgãos de segurança ainda atuam isolados.',
      'Polícias, Justiça e Ministério Público nem sempre compartilham dados',
      'e metas. {r}Em Pernambuco, o Pacto pela Vida, criado em 2007, reduziu',
      'os homicídios nos primeiros anos ao integrar essas instituições{/}.',
      'Nesse sentido, quando cada órgão trabalha sozinho, informações se',
      'perdem, investigações atrasam e o criminoso se aproveita das brechas.'
    ],[
      'Além disso, o Estado investe mais em reagir do que em prevenir. {r}Já',
      'em 1829, Robert Peel defendia que a eficiência da polícia se mede pela',
      'ausência de crimes, e não pela ação visível dos agentes{/}. Sob essa ótica,',
      'sem iluminação, escolas, praças e policiamento preventivo, o crime ocorre',
      'primeiro e a resposta vem depois, de modo que a população vive com medo',
      'mesmo após grandes operações.'
    ],[
      'Portanto, a segurança pública precisa de integração e prevenção.',
      'Para isso, {p}o Governo Federal deve fortalecer o Sistema Único de',
      'Segurança Pública, com metas comuns e dados compartilhados, a fim de',
      'prevenir crimes antes que eles aconteçam{/}.'
    ]
  ],
  notas:[
    'Compare com a versão 1: o tema é o mesmo, mas os desafios escolhidos são outros (integração e prevenção, em vez de impunidade e desigualdade).',
    'O D1 usa um repertório de Pernambuco (Pacto pela Vida) que prova o argumento com resultado concreto.',
    'O D2 usa Robert Peel, clássico da história da polícia, para defender a prevenção.',
    'A proposta responde aos dois desafios de uma vez: o SUSP integra os órgãos e organiza a prevenção.'
  ]
},
{
  id:'m44', base:'m4', curto:'Polícia comunitária',
  tema:'A importância da aproximação entre a polícia e a comunidade',
  tipo:'Versão 2 · outros dois benefícios: inteligência e mediação',
  p:[
    [
      '{r}Segundo Aristóteles, o ser humano é um "animal político", que só se',
      'realiza vivendo em comunidade{/}. Na segurança pública, essa ideia se',
      'traduz no policiamento comunitário, {t}essencial por fortalecer a',
      'inteligência policial e por resolver conflitos antes que virem crimes{/}.'
    ],[
      'Em primeiro lugar, a proximidade melhora a inteligência policial.',
      'Moradores que confiam no policial do bairro informam movimentações',
      'suspeitas, pontos de venda de drogas e veículos estranhos. {r}Para',
      'Émile Durkheim, laços sociais fortes reduzem o desvio de conduta{/}, e',
      'essa colaboração transforma a comunidade em parceira, de modo que',
      'as ações policiais se tornam mais precisas e menos arriscadas.'
    ],[
      'Além disso, o policial próximo resolve conflitos antes que cresçam.',
      'Brigas de vizinhos, som alto e pequenas desordens podem terminar em',
      'agressões se ninguém intervier. {r}Segundo a Teoria das Janelas',
      'Quebradas, a desordem não corrigida estimula delitos mais graves{/}.',
      'Nesse sentido, a mediação feita por quem conhece as partes evita que',
      'um desentendimento simples se transforme em homicídio.'
    ],[
      'Portanto, o policiamento comunitário deve ser ampliado. Para isso,',
      '{p}a Secretaria de Defesa Social deve criar conselhos comunitários de',
      'segurança em cada bairro, com policiais fixos e capacitados em mediação',
      'de conflitos, a fim de construir uma segurança feita com a população{/}.'
    ]
  ],
  notas:[
    'Compare com a versão 1: os benefícios mudam (inteligência e mediação, em vez de confiança e prevenção).',
    'Abertura filosófica (Aristóteles) ligada à ideia de comunidade.',
    'O D2 usa a Teoria das Janelas Quebradas no sentido certo: corrigir pequenas desordens cedo.',
    'A proposta traz uma medida concreta e local: conselhos comunitários de segurança.'
  ]
},
{
  id:'m45', base:'m2', curto:'Violência contra a mulher',
  tema:'Os desafios para combater a violência contra a mulher no Brasil',
  tipo:'Versão 2 · outras causas: herança patriarcal e dependência financeira',
  p:[
    [
      '{r}Em 2024, a Lei 14.994 tornou o feminicídio crime autônomo, com pena',
      'de até 40 anos{/}. A medida é importante, mas punir mais não basta, pois',
      'a violência contra a mulher persiste, {t}sobretudo pela herança',
      'patriarcal da sociedade e pela dependência financeira das vítimas{/}.'
    ],[
      'Em primeiro lugar, a herança patriarcal ainda molda as relações.',
      '{r}Em "Casa-Grande & Senzala", o pernambucano Gilberto Freyre descreve',
      'uma sociedade em que o homem detinha poder sobre a família{/}. Essa',
      'mentalidade sobrevive na ideia de que a mulher deve obediência ao',
      'companheiro, de modo que o ciúme e o controle são confundidos com amor',
      'e a agressão passa a ser vista como "correção".'
    ],[
      'Além disso, a dependência financeira prende a vítima ao agressor.',
      'Sem renda própria e muitas vezes com filhos pequenos, a mulher teme',
      'não ter como se sustentar se denunciar. {r}Dados do Anuário Brasileiro de',
      'Segurança Pública mostram mais de mil feminicídios por ano{/}, e muitos deles',
      'ocorrem após anos de agressões silenciadas por essa dependência, o que',
      'revela que autonomia também salva vidas.'
    ],[
      'Portanto, punir mais não basta: é preciso dar autonomia às vítimas.',
      'Para isso, {p}estados e municípios devem garantir o auxílio-aluguel',
      'da Lei Maria da Penha e cursos profissionalizantes, a fim de ajudar as',
      'mulheres a romper o ciclo de violência{/}.'
    ]
  ],
  notas:[
    'Compare com a versão 1: a abertura é outra lei (2024) e as causas mudam (patriarcado e dependência financeira).',
    'A introdução já antecipa a ideia central: aumentar a pena não resolve sozinho.',
    'O D1 usa um repertório pernambucano (Gilberto Freyre) para explicar a origem histórica do machismo.',
    'A proposta cita o auxílio-aluguel, medida protetiva incluída na Lei Maria da Penha em 2023.'
  ]
},
{
  id:'m46', base:'m5', curto:'Trânsito',
  tema:'Os desafios para reduzir as mortes no trânsito brasileiro',
  tipo:'Versão 2 · outros obstáculos: educação e infraestrutura',
  p:[
    [
      '{r}O movimento Maio Amarelo lembra todos os anos que a maioria',
      'dos acidentes de trânsito poderia ser evitada{/}. Ainda assim, as mortes',
      'persistem no Brasil, {t}sobretudo pela educação para o trânsito insuficiente',
      'e pela precariedade da infraestrutura viária{/}.'
    ],[
      'Em primeiro lugar, a educação para o trânsito é deixada de lado.',
      '{r}O Código de Trânsito Brasileiro prevê, no artigo 76, esse ensino nas',
      'escolas{/}, mas o tema raramente faz parte das aulas. Nesse sentido, muitos',
      'jovens aprendem a dirigir e a pilotar motos sem compreender os riscos, de',
      'modo que excesso de velocidade, ausência de capacete e celular ao volante',
      'parecem atitudes sem consequências.'
    ],[
      'Além disso, a infraestrutura precária aumenta o risco de acidentes.',
      'Buracos, sinalização apagada e falta de iluminação transformam ruas e',
      'estradas em armadilhas, principalmente para motociclistas e pedestres. {r}A',
      'Agenda 2030 da ONU, no Objetivo 11, propõe sistemas de transporte seguros',
      'para todos{/}. Contudo, sem manutenção das vias, até o motorista prudente',
      'fica exposto ao perigo.'
    ],[
      'Portanto, reduzir as mortes no trânsito exige educação e estrutura.',
      'Para isso, {p}as escolas devem incluir esse conteúdo nas aulas, e os governos',
      'devem recuperar e sinalizar as vias, a fim de proteger motoristas,',
      'motociclistas e pedestres{/}.'
    ]
  ],
  notas:[
    'Compare com a versão 1: em vez de imprudência e fiscalização, a versão 2 trata de educação e infraestrutura.',
    'O D1 cita um artigo específico do Código de Trânsito, repertório pouco usado e preciso.',
    'O D2 mostra que nem todo acidente é culpa do motorista, o que dá equilíbrio ao texto.',
    'A proposta tem um agente para cada argumento: escolas (educação) e governos (vias).'
  ]
},
{
  id:'m47', base:'m3', curto:'Crimes cibernéticos',
  tema:'Caminhos para combater os crimes cibernéticos no Brasil',
  tipo:'Versão 2 · outras causas: vazamento de dados e investigação lenta',
  p:[
    [
      '{r}O Marco Civil da Internet, de 2014, estabeleceu direitos e deveres',
      'para o uso da rede no Brasil{/}. Mesmo assim, os crimes cibernéticos',
      'crescem, {t}sobretudo pelo vazamento de dados pessoais e pela falta de',
      'estrutura especializada para investigar esses delitos{/}.'
    ],[
      'Em primeiro lugar, dados vazados abastecem os golpistas.',
      'Nome, CPF, endereço e telefone de milhões de brasileiros circulam',
      'na internet e permitem golpes cada vez mais convincentes. {r}O',
      'documentário "O Dilema das Redes" mostra que os dados pessoais se',
      'tornaram mercadoria valiosa{/}. Nesse sentido, quem tem as informações',
      'da vítima consegue se passar por banco, empresa ou parente.'
    ],[
      'Além disso, a investigação desses crimes ainda é lenta. Poucas',
      'cidades contam com delegacias especializadas em delitos digitais, e',
      'a perícia exige equipamentos e técnicos qualificados. {r}A Lei Carolina',
      'Dieckmann, de 2012, tornou crime a invasão de dispositivos{/}, mas, sem',
      'estrutura para identificar os autores, a punição é rara e os criminosos',
      'se sentem seguros para agir.'
    ],[
      'Portanto, combater os crimes cibernéticos exige proteção e',
      'investigação. Para isso, {p}os estados devem criar delegacias especializadas,',
      'e a Autoridade Nacional de Proteção de Dados deve punir empresas que vazam',
      'informações, a fim de reduzir os golpes e responsabilizar os autores{/}.'
    ]
  ],
  notas:[
    'Compare com a versão 1: o foco sai da vítima (falta de educação digital) e vai para as empresas e o Estado.',
    'O D1 explica por que os golpes ficaram convincentes: o golpista já tem os dados da vítima.',
    'O D2 usa uma lei de 2012 para mostrar que o problema não é falta de lei, e sim de estrutura.',
    'A proposta responsabiliza quem vaza dados e quem deve investigar.'
  ]
},
{
  id:'m48', base:'m6', curto:'Saúde mental do policial',
  tema:'Os desafios para cuidar da saúde mental dos policiais',
  tipo:'Versão 2 · tema tratado como "desafios": estigma e falta de estrutura',
  p:[
    [
      '{r}A Organização Mundial da Saúde define saúde como um estado de',
      'completo bem-estar físico, mental e social{/}. Para muitos policiais,',
      'porém, esse bem-estar é distante, {t}sobretudo pelo estigma dentro',
      'das corporações e pela falta de estrutura de atendimento psicológico{/}.'
    ],[
      'Em primeiro lugar, o estigma impede que o policial peça ajuda.',
      'Admitir sofrimento ainda é visto por muitos como sinal de fraqueza,',
      'e há o medo de perder a arma ou a função. {r}O filme "Tropa de Elite"',
      'mostra o capitão Nascimento sofrendo crises de pânico enquanto',
      'mantém o comando{/}, retrato de uma cultura em que o agente adoece',
      'calado, de modo que o problema só aparece quando já é grave.'
    ],[
      'Além disso, falta estrutura para cuidar da saúde mental na carreira.',
      'Em muitas unidades, não há psicólogos suficientes, e o atendimento só',
      'ocorre depois de uma crise ou de um afastamento. {r}A Lei 14.531, de',
      '2023, prevê ações de prevenção do suicídio entre esses profissionais{/},',
      'mas, sem equipes e acompanhamento periódico, a lei não chega a quem',
      'está na rua todos os dias.'
    ],[
      'Portanto, cuidar da mente do policial deve ser parte da rotina. Para',
      'isso, {p}as corporações devem oferecer atendimento psicológico periódico',
      'e sigiloso e campanhas internas contra o estigma, a fim de proteger',
      'quem protege a sociedade{/}.'
    ]
  ],
  notas:[
    'Compare com a versão 1: lá o tema foi tratado como "importância" (benefícios); aqui, como "desafios" (obstáculos).',
    'A definição de saúde da OMS é um repertório coringa para qualquer tema de saúde.',
    'O D1 usa um filme sobre a própria polícia, muito reconhecível pelo corretor.',
    'A proposta ataca os dois desafios: atendimento (estrutura) e campanhas (estigma).'
  ]
},
{
  id:'m49', base:'m7', curto:'Tráfico e juventude',
  tema:'O aliciamento de jovens pelo tráfico de drogas',
  tipo:'Versão 2 · outras causas: evasão escolar e pressão do consumo',
  p:[
    [
      '{r}Em "Capitães da Areia", Jorge Amado retrata meninos abandonados que',
      'encontram no crime uma forma de sobreviver{/}. Hoje, o tráfico ainda',
      'recruta jovens no Brasil, {t}sobretudo pela evasão escolar e pela',
      'pressão do consumo, que transforma o dinheiro fácil em sonho{/}.'
    ],[
      'Em primeiro lugar, o jovem fora da escola fica exposto ao crime.',
      'Sem aulas, sem acompanhamento e sem perspectiva de emprego, ele passa',
      'o dia nas ruas, onde o tráfico oferece ocupação e pertencimento.',
      '{r}Para o educador Paulo Freire, a educação muda pessoas, e pessoas',
      'transformam o mundo{/}. Nesse sentido, cada aluno que abandona a escola',
      'perde a chance de construir outro futuro.'
    ],[
      'Além disso, a pressão do consumo torna a criminalidade atraente.',
      'Roupas de marca, celulares caros e festas exibidas nas redes viram',
      'símbolo de sucesso. {r}Em "Vida para Consumo", Zygmunt Bauman afirma que, na',
      'sociedade atual, as pessoas passam a ser avaliadas pelo que consomem{/}. Sob',
      'essa ótica, o jovem pobre vê no tráfico um atalho para ser reconhecido,',
      'mesmo arriscando a liberdade e a vida.'
    ],[
      'Portanto, é preciso disputar os jovens com o tráfico. Para isso, {p}as',
      'secretarias de educação devem combater a evasão com busca ativa de',
      'alunos e escolas em tempo integral, a fim de oferecer aos jovens um',
      'caminho mais atraente do que o crime{/}.'
    ]
  ],
  notas:[
    'Compare com a versão 1: troca o filme pelo livro e as causas (evasão e consumo, em vez de oportunidades e ausência do Estado).',
    'O D2 traz uma causa pouco explorada: o desejo de status pelo consumo.',
    'Bauman é usado com o nome da obra, o que mostra domínio do repertório.',
    'A proposta cita a "busca ativa", estratégia real das redes de ensino contra a evasão.'
  ]
},
{
  id:'m50', base:'m9', curto:'Reconhecimento facial',
  tema:'O uso do reconhecimento facial na segurança pública',
  tipo:'Versão 2 · outra tecnologia do mesmo tema, com benefícios e limites',
  p:[
    [
      '{r}Programas como o Juntos pela Segurança, lançado em Pernambuco em',
      '2023, apostam em tecnologia e inteligência{/}. Ferramentas como o',
      'reconhecimento facial {t}podem ser aliadas da polícia, desde que se',
      'evitem erros de identificação e o uso indevido de dados{/}.'
    ],[
      'Em primeiro lugar, a tecnologia amplia a eficiência policial.',
      'Câmeras inteligentes ajudam a localizar foragidos, veículos roubados',
      'e pessoas desaparecidas em poucos minutos. {r}Como defendia Cesare',
      'Beccaria, a certeza da punição é mais eficaz do que a severidade da',
      'pena{/}, e a identificação rápida aumenta essa certeza, de modo que o',
      'criminoso passa a temer ser reconhecido nas ruas.'
    ],[
      'Além disso, a ferramenta exige limites para não violar direitos.',
      'Sistemas de reconhecimento podem errar, sobretudo com pessoas negras,',
      'e já houve casos de prisões injustas por identificação equivocada. {r}A',
      'Constituição Federal de 1988 garante que ninguém será considerado culpado',
      'antes de condenação definitiva{/}. Por isso, o alerta da máquina deve ser',
      'apenas o início de uma verificação feita por agentes humanos.'
    ],[
      'Portanto, a tecnologia deve servir à segurança com responsabilidade.',
      'Para isso, {p}a Secretaria de Defesa Social deve adotar protocolos que exijam',
      'confirmação humana e protejam os dados pessoais, a fim de prender os',
      'verdadeiros culpados sem violar os direitos de inocentes{/}.'
    ]
  ],
  notas:[
    'Compare com a versão 1: o tema de tecnologia agora é abordado pelo reconhecimento facial, e não pelas câmeras corporais.',
    'A tese é concessiva ("desde que"): defende a ferramenta, mas com condições.',
    'O D2 usa a presunção de inocência, princípio constitucional que todo policial precisa conhecer.',
    'A proposta traz a ideia central do texto: a máquina alerta, a pessoa confirma.'
  ]
},
{
  id:'m51', base:'m11', curto:'Educação e prevenção',
  tema:'A educação como ferramenta de prevenção da violência',
  tipo:'Versão 2 · outros benefícios: tempo integral e cultura do diálogo',
  p:[
    [
      '{r}Para Darcy Ribeiro, "a crise da educação no Brasil não é uma',
      'crise; é um projeto"{/}. Investir no ensino é, assim, uma escolha política,',
      'e a escola {t}previne a violência ao manter os jovens protegidos em tempo',
      'integral e ao ensinar a resolver conflitos pelo diálogo{/}.'
    ],[
      'Em primeiro lugar, a escola em tempo integral protege os jovens.',
      'Quando o aluno passa o dia em atividades de estudo, esporte e cultura,',
      'fica menos exposto à rua e ao aliciamento do tráfico. {r}O artigo 227 da',
      'Constituição Federal de 1988 exige "absoluta prioridade" para crianças e',
      'jovens{/}. Nesse sentido, ampliar a jornada escolar é cumprir essa prioridade',
      'e oferecer um ambiente seguro enquanto as famílias trabalham.'
    ],[
      'Além disso, a escola ensina a convivência e o diálogo. {r}Para Émile',
      'Durkheim, a educação é a socialização das novas gerações, que aprendem',
      'as regras da vida em sociedade{/}. Sob essa ótica, aulas sobre cidadania,',
      'mediação de conflitos e respeito às diferenças formam pessoas capazes de',
      'resolver desentendimentos sem agressão, de modo que a violência diminui',
      'dentro e fora da sala de aula.'
    ],[
      'Portanto, a escola deve ser a primeira barreira contra a violência.',
      'Para isso, {p}os governos devem ampliar o tempo integral e incluir mediação',
      'de conflitos no currículo, a fim de formar cidadãos que escolham o diálogo',
      'em vez da força{/}.'
    ]
  ],
  notas:[
    'Compare com a versão 1: a abertura é crítica (Darcy Ribeiro) e os benefícios são outros.',
    'O D1 trata do tempo (escola integral); o D2, do conteúdo (diálogo e cidadania).',
    'Durkheim aparece com um conceito diferente do usual (educação como socialização), o que mostra repertório variado.',
    'A proposta é específica: mediação de conflitos no currículo.'
  ]
},
{
  id:'m52', base:'m16', curto:'Valorização do policial',
  tema:'A valorização do profissional de segurança pública',
  tipo:'Versão 2 · outros benefícios: permanência na carreira e confiança social',
  p:[
    [
      '{r}Para Thomas Hobbes, o Estado existe para garantir a segurança dos',
      'cidadãos{/}, e quem cumpre essa função nas ruas é o profissional de',
      'segurança pública. Por isso, {t}valorizá-lo é indispensável, pois',
      'mantém bons profissionais na carreira e fortalece a confiança social{/}.'
    ],[
      'Em primeiro lugar, a valorização evita a perda de bons agentes.',
      'Salários defasados, escalas exaustivas e falta de perspectiva levam muitos',
      'policiais a abandonar a carreira após anos de formação. {r}Para Byung-Chul',
      'Han, a cobrança excessiva por desempenho gera esgotamento{/}. Nesse sentido,',
      'sem progressão funcional e descanso adequado, o Estado desperdiça',
      'investimento e perde experiência acumulada.'
    ],[
      'Além disso, o policial valorizado aproxima a polícia da sociedade.',
      'Bem treinado e respeitado, ele atua com mais segurança, técnica e',
      'cordialidade. {r}Robert Peel já afirmava, em 1829, que "a polícia é o',
      'público e o público é a polícia"{/}. Sob essa ótica, valorizar quem',
      'veste a farda é valorizar a própria comunidade, de modo que a',
      'confiança e a colaboração da população tendem a crescer.'
    ],[
      'Portanto, a valorização do policial beneficia toda a sociedade. Para',
      'isso, {p}o Governo do Estado deve garantir salário digno, plano de carreira',
      'e formação continuada, a fim de manter profissionais experientes nas ruas',
      'e fortalecer a confiança da população{/}.'
    ]
  ],
  notas:[
    'Compare com a versão 1: em vez de eficiência e saúde, a versão 2 fala de permanência na carreira e confiança da população.',
    'Hobbes na introdução liga a função do Estado ao trabalho concreto do policial.',
    'O D1 mostra o custo de perder profissionais já formados, argumento econômico e convincente.',
    'Robert Peel no D2 transforma a valorização do policial em benefício para a comunidade.'
  ]
},
{
  id:'m53', base:'m13', curto:'Apostas on-line',
  tema:'Os impactos das apostas on-line na sociedade brasileira',
  tipo:'Versão 2 · outras causas: publicidade e falta de educação financeira',
  p:[
    [
      '{r}O documentário "O Dilema das Redes" mostra que aplicativos são',
      'projetados para prender a atenção do usuário{/}. Nas apostas on-line, esse',
      'risco se agrava, {t}sobretudo pela publicidade agressiva voltada aos jovens',
      'e pela falta de educação financeira da população{/}.'
    ],[
      'Em primeiro lugar, a publicidade apresenta a aposta como diversão.',
      'Influenciadores e atletas associam o jogo a sucesso, riqueza e',
      'emoção, sem mostrar as perdas. {r}Para Zygmunt Bauman, na sociedade',
      'de consumo, as pessoas passam a ser avaliadas pelo que possuem{/}.',
      'Sob essa ótica, o jovem vê na aposta um atalho para o status, de',
      'modo que começa a jogar cedo e corre mais risco de se viciar.'
    ],[
      'Além disso, falta educação financeira à maior parte da população.',
      'Muitos apostadores não entendem que, no longo prazo, as plataformas sempre',
      'lucram e o jogador tende a perder. {r}A Base Nacional Comum Curricular inclui',
      'a educação financeira entre os temas das escolas{/}, mas o conteúdo ainda é',
      'pouco trabalhado, e muitas famílias comprometem salários e se endividam',
      'sem perceber.'
    ],[
      'Portanto, é preciso proteger a população das apostas. Para isso,',
      '{p}o governo deve restringir a publicidade das "bets", e as escolas devem',
      'ensinar educação financeira desde cedo, a fim de evitar o vício e o',
      'endividamento das famílias{/}.'
    ]
  ],
  notas:[
    'Compare com a versão 1: o foco sai das consequências (dívidas e lavagem) e vai para as causas (publicidade e falta de educação financeira).',
    'O D1 mostra quem lucra com a imagem de "diversão": influenciadores e atletas.',
    'O D2 usa a BNCC, repertório educacional pouco usado e preciso.',
    'A proposta tem dois agentes, um para cada causa.'
  ]
},
{
  id:'m54', base:'m14', curto:'Inteligência artificial',
  tema:'A inteligência artificial na segurança pública',
  tipo:'Versão 2 · posição equilibrada: benefícios com regras',
  p:[
    [
      '{r}Para Aristóteles, a virtude está no meio-termo entre os excessos{/}.',
      'Na segurança pública, a inteligência artificial (IA) pede esse equilíbrio:',
      '{t}ela pode tornar a polícia mais eficiente, mas exige regras para não',
      'reproduzir discriminações{/}.'
    ],[
      'Em primeiro lugar, a IA ajuda a usar melhor as informações',
      'policiais. Sistemas que cruzam registros de ocorrências indicam horários',
      'e locais com mais crimes, o que orienta o patrulhamento. {r}Em Pernambuco, o',
      'Pacto pela Vida já mostrou que gestão baseada em dados e metas contribui',
      'para reduzir homicídios{/}. Assim, a tecnologia tende a ampliar esse modelo,',
      'de modo que o efetivo seja usado onde é mais necessário.'
    ],[
      'Além disso, a IA pode repetir preconceitos se não houver controle.',
      'Algoritmos aprendem com dados do passado e, se esses dados refletem',
      'abordagens desiguais, tendem a apontar sempre os mesmos bairros e grupos.',
      '{r}O artigo 5º da Constituição Federal de 1988 garante que todos são iguais',
      'perante a lei{/}. Por isso, decisões automatizadas precisam ser auditadas',
      'para não transformar preconceito em estatística.'
    ],[
      'Portanto, a inteligência artificial deve ser usada com equilíbrio.',
      'Para isso, {p}o Ministério da Justiça deve criar regras de uso e',
      'auditoria dos sistemas, com transparência e controle humano, a fim de',
      'unir eficiência policial e respeito aos direitos{/}.'
    ]
  ],
  notas:[
    'Compare com a versão 1: lá a tese apontava só riscos; aqui o texto pesa benefícios e riscos.',
    'Aristóteles (meio-termo) anuncia a estrutura do texto: um parágrafo a favor, outro com cuidados.',
    'O D1 liga a IA a uma política real de Pernambuco baseada em dados.',
    'O D2 explica como um algoritmo pode discriminar, sem jargão técnico.'
  ]
},
{
  id:'m55', base:'m15', curto:'Telas na infância',
  tema:'O uso excessivo de celulares e telas por crianças e adolescentes',
  tipo:'Versão 2 · foco nas causas: falta de supervisão e design viciante',
  p:[
    [
      '{r}Para Zygmunt Bauman, a modernidade é "líquida": relações rápidas,',
      'frágeis e cada vez mais mediadas pela tecnologia{/}. Entre crianças e',
      'adolescentes, o uso excessivo de telas cresce, {t}sobretudo pela falta de',
      'supervisão das famílias e pelo funcionamento viciante das plataformas{/}.'
    ],[
      'Em primeiro lugar, muitas famílias não acompanham o uso das',
      'telas. Com pais sobrecarregados pelo trabalho, o celular vira babá, e',
      'a criança passa horas na internet sem limites de tempo ou de conteúdo.',
      '{r}A Constituição Federal de 1988, no artigo 227, atribui também à família',
      'o dever de proteger crianças e adolescentes{/}. Nesse sentido, a falta de',
      'supervisão deixa os filhos expostos a riscos que não sabem reconhecer.'
    ],[
      'Além disso, as plataformas são projetadas para prender a atenção.',
      'Rolagem infinita, notificações e vídeos curtos estimulam o uso contínuo e',
      'dificultam a autorregulação, especialmente na infância. {r}O documentário "O',
      'Dilema das Redes" mostra que esses recursos são pensados para maximizar',
      'o tempo de uso{/}. Sob essa ótica, culpar só a criança ignora uma indústria',
      'feita para viciar.'
    ],[
      'Portanto, a infância digital exige proteção conjunta. Para isso,',
      '{p}as famílias devem usar controle parental, as escolas devem orientar',
      'os pais, e o Congresso deve exigir proteções nas plataformas, a fim',
      'de garantir um uso saudável da tecnologia{/}.'
    ]
  ],
  notas:[
    'Compare com a versão 1: lá o texto tratava das consequências; aqui trata das causas.',
    'O D1 responsabiliza a família com base na Constituição, sem culpar os pais de forma agressiva.',
    'O D2 mostra que o problema também é da indústria, o que deixa a argumentação mais completa.',
    'A proposta tem três agentes (família, escola e Congresso), cada um com uma ação clara.'
  ]
},
{
  id:'m65', imp:true, prova:'Soldado PMPE 2024', curto:'Turismo sustentável',
  tema:'Desafios para a promoção do turismo sustentável no Brasil',
  tipo:'Tema real · Soldado PMPE 2024 (Instituto AOCP) · "desafios" pede dois obstáculos',
  p:[
    [
      '{r}A Lei Geral do Turismo (Lei 11.771/2008) orienta a política do',
      'setor pelo princípio do desenvolvimento justo e sustentável{/}. No Brasil, no',
      'entanto, esse ideal enfrenta desafios, {t}sobretudo a exploração predatória',
      'dos destinos e a exclusão das comunidades locais{/}.'
    ],
    [
      'Em primeiro lugar, a falta de planejamento favorece o turismo',
      'predatório. Em muitos destinos, o excesso de visitantes, o lixo e as',
      'construções irregulares degradam as belezas que atraem os turistas.',
      '{r}Fernando de Noronha mostra outro caminho: cobra uma taxa de preservação',
      'ambiental e limita o número de visitantes{/}. Sob essa ótica, sem controle',
      'e fiscalização, o turismo destrói o próprio patrimônio.'
    ],
    [
      'Além disso, os benefícios do turismo nem sempre chegam a quem vive',
      'nos destinos. Grandes empreendimentos encarecem o custo de vida e afastam',
      'moradores tradicionais, como pescadores e artesãos. {r}A Agenda 2030 da ONU,',
      'no ODS 8, defende um turismo sustentável que gere empregos e valorize a',
      'cultura local{/}. Nesse sentido, excluir a comunidade contraria a própria',
      'ideia de sustentabilidade.'
    ],
    [
      'Portanto, o turismo sustentável depende de planejamento e inclusão.',
      'Para isso, {p}o Ministério do Turismo, com estados e municípios, deve limitar',
      'a visitação em áreas frágeis e capacitar moradores para o turismo de base',
      'comunitária, a fim de preservar os destinos e distribuir a renda{/}.'
    ]
  ],
  notas:[
    'Este tema caiu de verdade para Soldado PMPE em 2024. A tese responde aos "desafios" com dois obstáculos: a exploração predatória e a exclusão das comunidades.',
    'Fernando de Noronha é um repertório de Pernambuco que prova, com um caso real, que o controle de visitantes é possível.',
    'O D2 usa o ODS 8 da Agenda 2030, repertório coringa para quase todo tema de sustentabilidade.',
    'A proposta retoma os dois desenvolvimentos: o limite de visitação responde ao D1, e o turismo de base comunitária, ao D2.'
  ]
},
{
  id:'m66', imp:true, prova:'2º Tenente PMPE 2024', curto:'Idoso no mercado de trabalho',
  tema:'Obstáculos para a inserção da pessoa idosa no mercado de trabalho brasileiro',
  tipo:'Tema real · 2º Tenente PMPE 2024 (Instituto AOCP) · "obstáculos" pede dois problemas',
  p:[
    [
      '{r}Segundo o Censo de 2022, os brasileiros com 60 anos ou mais já',
      'somam cerca de 32 milhões, ou 15,6% da população{/}. Apesar disso, a inserção',
      'da pessoa idosa no mercado de trabalho ainda é difícil, {t}sobretudo pelo',
      'preconceito etário e pela falta de qualificação digital{/}.'
    ],
    [
      'Em primeiro lugar, o etarismo fecha portas. Muitas empresas associam',
      'a idade à lentidão e preferem contratar jovens, ignorando a experiência e',
      'a responsabilidade dos mais velhos. {r}O Estatuto da Pessoa Idosa, no artigo',
      '27, proíbe a discriminação e a fixação de idade máxima na admissão em',
      'qualquer trabalho{/}. Nesse sentido, a lei existe, mas o preconceito ainda',
      'decide muitas seleções.'
    ],
    [
      'Além disso, a falta de qualificação digital afasta o idoso das',
      'vagas. Com a automação, quase toda função exige computador, aplicativos',
      'e sistemas on-line, que muitos não aprenderam a usar. Nesse contexto,',
      '{r}a Reforma da Previdência de 2019 passou a exigir idade mínima para a',
      'aposentadoria{/}, de modo que mais pessoas terão de trabalhar por mais tempo',
      'sem estar preparadas.'
    ],
    [
      'Portanto, é preciso abrir o mercado à experiência. Para isso, {p}o',
      'Ministério do Trabalho, em parceria com o Sistema S, deve oferecer cursos',
      'gratuitos de informática para pessoas idosas e incentivos às empresas que',
      'as contratarem, a fim de garantir renda e dignidade nessa fase da vida{/}.'
    ]
  ],
  notas:[
    'Este tema caiu para 2º Tenente na mesma prova de 2024. A AOCP pode cobrar de Soldado um tema parecido.',
    '"Obstáculos" pede dois problemas: o preconceito etário (D1) e a falta de qualificação digital (D2).',
    'O dado do Censo 2022 abre o texto com informatividade, e o artigo 27 do Estatuto da Pessoa Idosa prova o argumento do D1.',
    'A Reforma da Previdência liga o tema à realidade: as pessoas terão de trabalhar por mais tempo.'
  ]
},
{
  id:'m67', imp:true, curto:'Endividamento das famílias',
  tema:'Os desafios para combater o endividamento das famílias brasileiras',
  tipo:'Tema improvável · economia e consumo',
  p:[
    [
      '{r}Segundo a Confederação Nacional do Comércio (CNC), cerca de oito',
      'em cada dez famílias brasileiras estão endividadas{/}. Esse quadro persiste,',
      '{t}sobretudo em razão do estímulo constante ao consumo e da falta de educação',
      'financeira{/}.'
    ],
    [
      'Em primeiro lugar, a sociedade atual estimula o consumo a todo',
      'momento. Propagandas, redes sociais e crédito fácil no celular transformam',
      'desejos em necessidades e incentivam compras parceladas. {r}Zygmunt Bauman,',
      'em "Vida para Consumo", afirma que as pessoas passaram a ser avaliadas',
      'pelo que consomem{/}. Dessa forma, muitas famílias se endividam para manter',
      'uma aparência de bem-estar.'
    ],
    [
      'Além disso, falta educação financeira à maior parte da população.',
      'Sem aprender a planejar o orçamento, muitos usam o cartão de crédito e o',
      'cheque especial, que têm juros altos, para pagar despesas básicas. Nesse',
      'contexto, {r}a Lei do Superendividamento (Lei 14.181/2021) criou regras',
      'para renegociar dívidas preservando o mínimo existencial{/}, o que mostra a',
      'gravidade do problema.'
    ],
    [
      'Portanto, o endividamento exige prevenção e apoio. Para isso, {p}as',
      'escolas devem ensinar educação financeira, já prevista na Base Nacional',
      'Comum Curricular, e os Procons devem divulgar a renegociação prevista em',
      'lei, a fim de reduzir a inadimplência e proteger a renda das famílias{/}.'
    ]
  ],
  notas:[
    'Temas de economia parecem distantes da polícia, mas cursos preparatórios relatam que a AOCP já cobrou consumo e endividamento em prova de PM.',
    'O dado da CNC abre o texto com informação concreta, e Bauman explica a causa cultural do problema.',
    'O D2 cita uma lei específica (Lei 14.181/2021), o que mostra domínio do assunto.',
    'A proposta tem dois agentes, escolas e Procons, cada um ligado a um desenvolvimento.'
  ]
},
{
  id:'m68', imp:true, curto:'Inclusão digital',
  tema:'Os desafios da inclusão digital no Brasil',
  tipo:'Tema improvável · tecnologia e cidadania',
  p:[
    [
      '{r}O Marco Civil da Internet (Lei 12.965/2014) afirma que o acesso à',
      'internet é essencial ao exercício da cidadania{/}. No Brasil, no entanto,',
      'a inclusão digital ainda é incompleta, {t}sobretudo pela desigualdade na',
      'qualidade do acesso e pela falta de habilidades digitais{/}.'
    ],
    [
      'Em primeiro lugar, estar conectado não significa ter acesso de',
      'qualidade. Nas classes mais pobres, a internet chega por planos de celular',
      'com pouca franquia, o que dificulta estudar, trabalhar ou buscar serviços',
      'públicos. {r}Segundo a pesquisa TIC Domicílios 2025, 87% dos usuários das',
      'classes D e E acessam a rede apenas pelo celular{/}. Sob essa ótica, a',
      'desigualdade social se repete no mundo digital.'
    ],
    [
      'Além disso, muitos brasileiros não sabem usar a tecnologia com',
      'segurança. Idosos e pessoas com pouca escolaridade têm dificuldade com',
      'aplicativos bancários e serviços do governo e viram alvos fáceis de',
      'golpes. {r}Paulo Freire defendia uma educação que tornasse o cidadão capaz',
      'de ler o mundo de forma crítica{/}. Nesse sentido, a alfabetização digital',
      'também protege direitos e evita fraudes.'
    ],
    [
      'Portanto, incluir digitalmente é garantir cidadania. Para isso,',
      '{p}o Governo Federal, com estados e municípios, deve ampliar a internet',
      'gratuita em escolas e praças e oferecer cursos de alfabetização digital,',
      'a fim de reduzir a desigualdade e proteger a população contra golpes{/}.'
    ]
  ],
  notas:[
    'Segundo cursos preparatórios, a AOCP já cobrou alfabetização digital em prova de PM.',
    'A tese separa dois desafios: a qualidade do acesso (D1) e as habilidades digitais (D2).',
    'O D2 liga o tema à segurança pública pelos golpes digitais, sem sair do recorte da inclusão.',
    'Lei na introdução (Marco Civil) e dado no D1 (TIC Domicílios) dão precisão ao texto.'
  ]
},
{
  id:'m69', imp:true, curto:'Automedicação e internet',
  tema:'Os riscos da automedicação e da busca por diagnósticos na internet',
  tipo:'Tema improvável · saúde · "riscos" pede dois efeitos',
  p:[
    [
      '{r}A Organização Mundial da Saúde define saúde como "um estado',
      'de completo bem-estar físico, mental e social"{/}. A automedicação e os',
      'diagnósticos feitos pela internet ameaçam esse ideal, {t}pois atrasam o',
      'tratamento correto e provocam intoxicações{/}.'
    ],
    [
      'Em primeiro lugar, o "diagnóstico" pesquisado na internet pode',
      'esconder doenças graves. Sites e vídeos oferecem respostas rápidas, mas',
      'não examinam o paciente nem consideram seu histórico. {r}Segundo pesquisa',
      'do ICTQ com o Datafolha, 86% dos brasileiros admitiram se automedicar em',
      '2024{/}. Dessa forma, muitos tratam apenas os sintomas e só procuram o médico',
      'quando o quadro já se agravou.'
    ],
    [
      'Além disso, o uso de remédios sem orientação causa intoxicações.',
      'Analgésicos, calmantes e antibióticos tomados em excesso podem',
      'lesar órgãos, causar dependência ou gerar resistência bacteriana. {r}Os',
      'medicamentos lideram há décadas os registros de intoxicação do Sinitox,',
      'sistema de informações tóxico-farmacológicas da Fiocruz{/}. Nesse sentido,',
      'o remédio guardado em casa vira um risco.'
    ],
    [
      'Portanto, é preciso combater a automedicação. Para isso, {p}o',
      'Ministério da Saúde deve ampliar o atendimento nas unidades básicas e',
      'promover campanhas sobre o uso correto de medicamentos, com apoio dos',
      'farmacêuticos, a fim de evitar intoxicações e diagnósticos tardios{/}.'
    ]
  ],
  notas:[
    'Segundo cursos preparatórios, a AOCP já cobrou um tema sobre informações de saúde na internet em prova de PM.',
    '"Riscos" pede dois efeitos: o diagnóstico tardio (D1) e a intoxicação (D2).',
    'Os dados do ICTQ e da Fiocruz dão informatividade sem nenhum número inventado.',
    'A finalidade da proposta retoma os dois riscos: intoxicações e diagnósticos tardios.'
  ]
},
{
  id:'m70', imp:true, curto:'Lixo plástico',
  tema:'Os desafios para reduzir a poluição por plástico no Brasil',
  tipo:'Tema improvável · meio ambiente e consumo',
  p:[
    [
      '{r}Segundo estudo do WWF de 2019, o Brasil é o quarto maior produtor de',
      'lixo plástico do mundo e recicla pouco mais de 1% desse material{/}. Reduzir',
      'essa poluição é um desafio, {t}sobretudo em razão da cultura do descartável',
      'e das falhas na coleta seletiva{/}.'
    ],
    [
      'Em primeiro lugar, o consumo de descartáveis faz parte da',
      'rotina. Copos, canudos, sacolas e embalagens são usados por poucos',
      'minutos e levam séculos para se decompor, poluindo rios, mangues e',
      'o mar. {r}A Agenda 2030 da ONU, no ODS 14, pede a redução da poluição',
      'marinha{/}. Nesse sentido, a praticidade do plástico esconde um alto custo',
      'ambiental.'
    ],
    [
      'Além disso, a gestão dos resíduos ainda é falha. Muitos municípios',
      'não têm coleta seletiva, e grande parte do lixo vai para aterros ou',
      'lixões sem nenhuma triagem. {r}A Política Nacional de Resíduos Sólidos (Lei',
      '12.305/2010) prevê a logística reversa e a responsabilidade compartilhada',
      'entre poder público, empresas e consumidores{/}. Contudo, sem fiscalização,',
      'a lei pouco muda a realidade.'
    ],
    [
      'Portanto, enfrentar o lixo plástico exige mudar hábitos e gestão.',
      'Para isso, {p}as prefeituras devem ampliar a coleta seletiva com apoio às',
      'cooperativas de catadores, e as escolas devem promover campanhas contra',
      'os descartáveis, a fim de proteger rios, mangues e o mar{/}.'
    ]
  ],
  notas:[
    'Segundo cursos preparatórios, a AOCP já cobrou um tema sobre o uso de canudos de plástico.',
    'A tese tem uma causa cultural (os descartáveis) e uma estrutural (a gestão do lixo).',
    'A Política Nacional de Resíduos Sólidos é o repertório-chave de qualquer tema sobre lixo.',
    'Rios e mangues aproximam o texto da realidade de Pernambuco sem sair do tema.'
  ]
},
{
  id:'m71', imp:true, curto:'Trabalho por aplicativos',
  tema:'Os desafios do trabalho por aplicativos no Brasil',
  tipo:'Tema improvável · trabalho e economia',
  p:[
    [
      '{r}Segundo o IBGE, cerca de 1,7 milhão de brasileiros trabalhavam por',
      'meio de aplicativos em 2024{/}. Embora ofereça renda rápida, essa atividade',
      'traz desafios, {t}sobretudo a precarização das condições de trabalho e os',
      'riscos à segurança dos trabalhadores{/}.'
    ],
    [
      'Em primeiro lugar, o trabalho por aplicativo é marcado pela',
      'precarização. Sem carteira assinada, o trabalhador não tem férias,',
      'descanso remunerado nem proteção garantida em caso de doença e cumpre',
      'jornadas longas para compensar ganhos baixos. {r}O sociólogo Ricardo',
      'Antunes chama esse processo de "uberização" do trabalho{/}. Dessa forma, a',
      'flexibilidade prometida esconde a falta de direitos.'
    ],
    [
      'Além disso, entregadores e motoristas estão expostos a riscos',
      'diários. A pressão por mais corridas incentiva o excesso de velocidade,',
      'e muitos trabalham à noite em áreas violentas, sujeitos a assaltos e',
      'acidentes. {r}A Constituição Federal de 1988, no artigo 7º, garante aos',
      'trabalhadores a redução dos riscos inerentes ao trabalho{/}. Nesse sentido,',
      'a segurança desses profissionais não pode depender só deles.'
    ],
    [
      'Portanto, o trabalho por aplicativo precisa de proteção. Para isso,',
      '{p}o Congresso Nacional deve aprovar regras que garantam previdência e seguro',
      'contra acidentes, e as plataformas devem limitar jornadas e oferecer pontos',
      'de apoio, a fim de assegurar renda digna e segurança a esses trabalhadores{/}.'
    ]
  ],
  notas:[
    'Segundo cursos preparatórios, a AOCP já cobrou serviços por aplicativo em prova de polícia.',
    'A tese une economia e segurança: a precarização (D1) e os riscos no trânsito e nas ruas (D2).',
    '"Embora ofereça" usa a concessão com subjuntivo, um ponto de gramática que o critério 4 observa.',
    'A proposta divide os agentes: o Congresso cria as regras, e as plataformas cumprem.'
  ]
},
{
  id:'m72', imp:true, curto:'Mulher no mercado de trabalho',
  tema:'Os desafios para a igualdade de gênero no mercado de trabalho brasileiro',
  tipo:'Tema improvável · gênero e trabalho (não é violência contra a mulher)',
  p:[
    [
      '{r}A Constituição Federal de 1988, no artigo 7º, proíbe a diferença de',
      'salários por motivo de sexo{/}. Na prática, porém, as mulheres ainda ganham',
      'menos e têm menos oportunidades, {t}sobretudo pela sobrecarga do trabalho',
      'doméstico e pelo preconceito nas empresas{/}.'
    ],
    [
      'Em primeiro lugar, a dupla jornada limita a carreira feminina. Além',
      'do emprego, a maior parte das tarefas de casa e do cuidado com filhos',
      'e idosos ainda recai sobre as mulheres. {r}Segundo o IBGE, em 2022 elas',
      'dedicaram, em média, 21,3 horas semanais a essas atividades, contra 11,7',
      'horas dos homens{/}. Desse modo, sobra menos tempo para estudar e disputar',
      'promoções.'
    ],
    [
      'Além disso, o preconceito ainda pesa em contratações e promoções.',
      'Há empresas que evitam contratar mulheres por receio da maternidade e que',
      'as afastam de cargos de chefia por estereótipos de gênero. {r}O Relatório de',
      'Transparência Salarial do Ministério do Trabalho mostra que elas recebem',
      'cerca de 20% menos que os homens{/}. Sob essa ótica, a igualdade da lei ainda',
      'não chegou ao salário.'
    ],
    [
      'Portanto, a igualdade de gênero no trabalho exige ação conjunta.',
      'Para isso, {p}o Ministério do Trabalho deve fiscalizar a Lei da Igualdade',
      'Salarial (Lei 14.611/2023), e os municípios devem ampliar as vagas em',
      'creches, a fim de reduzir a dupla jornada e garantir salários iguais{/}.'
    ]
  ],
  notas:[
    'Segundo cursos preparatórios, a AOCP já cobrou o lugar da mulher na sociedade do século XXI.',
    'O recorte é o trabalho: falar de feminicídio ou de violência doméstica aqui seria tangenciar o tema.',
    'Os dados do IBGE e do Ministério do Trabalho sustentam os dois argumentos com números oficiais.',
    'As creches respondem ao D1 (dupla jornada), e a fiscalização da lei responde ao D2 (salários).'
  ]
},
{
  id:'m73', imp:true, curto:'Cobertura vacinal',
  tema:'Os desafios para ampliar a cobertura vacinal no Brasil',
  tipo:'Tema improvável · saúde pública',
  p:[
    [
      '{r}Criado em 1973, o Programa Nacional de Imunizações tornou o Brasil',
      'referência mundial em vacinação{/}. Nos últimos anos, no entanto, a cobertura',
      'vacinal caiu, {t}sobretudo por causa da desinformação nas redes sociais e',
      'das dificuldades de acesso aos postos de saúde{/}.'
    ],
    [
      'Em primeiro lugar, as notícias falsas alimentam o medo das vacinas.',
      'Boatos sobre efeitos colaterais inexistentes circulam rapidamente e levam',
      'muitos pais a deixar de vacinar os filhos. {r}Com a queda da vacinação,',
      'o sarampo voltou a circular, e o Brasil perdeu, em 2019, o certificado',
      'de país livre da doença, recuperado só em 2024{/}. Nesse sentido, a',
      'desinformação ameaça conquistas de décadas.'
    ],
    [
      'Além disso, muitas famílias têm dificuldade de chegar às unidades',
      'de saúde. Postos que funcionam só em horário comercial, filas e longas',
      'distâncias nas áreas rurais afastam trabalhadores que não podem faltar',
      'ao emprego. {r}A Constituição Federal de 1988, no artigo 196, define a saúde',
      'como direito de todos e dever do Estado{/}. Dessa forma, facilitar o acesso',
      'é cumprir esse dever.'
    ],
    [
      'Portanto, ampliar a vacinação exige informação e acesso. Para isso,',
      '{p}o Ministério da Saúde, com estados e municípios, deve promover campanhas',
      'contra notícias falsas e levar a vacinação a escolas e a postos com horário',
      'estendido, a fim de proteger a população de doenças já controladas{/}.'
    ]
  ],
  notas:[
    'Saúde pública é tema de atualidade que pode aparecer para qualquer cargo, inclusive de polícia.',
    'O PNI dá contexto histórico, e a perda do certificado do sarampo é um fato concreto e verificável.',
    'O D1 conversa com o tema das notícias falsas, e o D2, com a desigualdade de acesso.',
    'A proposta ataca as duas causas: campanhas (D1) e vacinação nas escolas e em horário estendido (D2).'
  ]
},
{
  id:'m74', imp:true, curto:'Saneamento básico',
  tema:'Os desafios para universalizar o saneamento básico no Brasil',
  tipo:'Tema improvável · infraestrutura e saúde',
  p:[
    [
      '{r}Segundo o Instituto Trata Brasil, quase metade dos brasileiros',
      '(44,8%) não tem coleta de esgoto, e 16,9% não têm acesso à água tratada{/}.',
      'Esse cenário persiste, {t}sobretudo pela falta histórica de investimentos e',
      'pela exclusão das periferias{/}.'
    ],
    [
      'Em primeiro lugar, o saneamento recebeu poucos investimentos por',
      'décadas. Como as obras de esgoto ficam enterradas e demoram a ficar',
      'prontas, muitos governos preferiram projetos mais visíveis. {r}O Marco Legal',
      'do Saneamento (Lei 14.026/2020) fixou a meta de levar água tratada a 99%',
      'da população e coleta de esgoto a 90% até 2033{/}. Contudo, sem investimento',
      'constante, essas metas correm risco.'
    ],
    [
      'Além disso, a falta de saneamento atinge sobretudo as periferias.',
      'Nessas áreas, o esgoto corre a céu aberto e contamina rios e mangues,',
      'espalhando doenças como diarreia, hepatite A e leptospirose. {r}A',
      'Constituição Federal de 1988, no artigo 23, atribui à União, aos estados',
      'e aos municípios o dever comum de melhorar o saneamento básico{/}. Logo, a',
      'omissão prejudica os mais pobres.'
    ],
    [
      'Portanto, universalizar o saneamento é questão de saúde e dignidade.',
      'Para isso, {p}o Governo Federal deve ampliar o financiamento às obras nos',
      'municípios mais pobres, e as agências reguladoras devem fiscalizar as metas',
      'do Marco Legal, a fim de levar água e esgoto tratados a todos até 2033{/}.'
    ]
  ],
  notas:[
    'Saneamento é um tema de atualidade com dados oficiais fáceis de encontrar nos textos motivadores.',
    '"Universalizar" pede dois obstáculos: a falta de investimento (D1) e a exclusão das periferias (D2).',
    'O Marco Legal, com metas e prazo, mostra informatividade; o artigo 23 da Constituição divide a responsabilidade.',
    'A proposta retoma a meta de 2033, o que dá coerência entre o D1 e a conclusão.'
  ]
},
{
  id:'m75', imp:true, curto:'Patrimônio cultural',
  tema:'Os desafios para preservar o patrimônio cultural brasileiro',
  tipo:'Tema improvável · cultura e identidade',
  p:[
    [
      '{r}A Constituição Federal de 1988, no artigo 216, protege como',
      'patrimônio cultural os bens materiais e imateriais ligados à memória do',
      'povo brasileiro{/}. Preservá-lo, contudo, é difícil, {t}sobretudo pela falta de',
      'investimento público e pela desvalorização da cultura popular{/}.'
    ],
    [
      'Em primeiro lugar, a falta de investimento põe em risco o patrimônio',
      'material. Museus, igrejas e casarões históricos sofrem com infiltrações,',
      'instalações elétricas antigas e ausência de manutenção. {r}O incêndio do',
      'Museu Nacional, no Rio de Janeiro, em 2018, destruiu grande parte de um',
      'acervo de cerca de 20 milhões de itens{/}. Dessa forma, o descaso transforma',
      'a memória do país em cinzas.'
    ],
    [
      'Além disso, a cultura popular ainda é pouco valorizada. Mestres de',
      'maracatu, cavalo-marinho e artesanato envelhecem sem apoio para ensinar',
      'seus saberes aos jovens. {r}O frevo, reconhecido pela UNESCO em 2012 como',
      'Patrimônio Cultural Imaterial da Humanidade, mostra o valor dessas',
      'expressões{/}. Nesse sentido, preservar a cultura popular é proteger a',
      'identidade de um povo.'
    ],
    [
      'Portanto, preservar o patrimônio é proteger a história do país. Para',
      'isso, {p}o Ministério da Cultura, com o Iphan, deve financiar a manutenção',
      'de museus e prédios históricos e apoiar mestres da cultura popular em',
      'oficinas nas escolas, a fim de manter viva a memória brasileira{/}.'
    ]
  ],
  notas:[
    'Cultura parece longe da polícia, mas o tema de 2024 (turismo) mostrou que a AOCP cobra temas ligados à identidade e ao patrimônio.',
    'Frevo, maracatu e cavalo-marinho são repertórios de Pernambuco que mostram conhecimento local.',
    'O D1 trata do patrimônio material, e o D2, do imaterial: uma divisão clara e fácil de lembrar.',
    'A proposta responde aos dois: manutenção de museus (D1) e apoio aos mestres (D2).'
  ]
},
{
  id:'m76', imp:true, curto:'Hábito de leitura',
  tema:'Os desafios para formar leitores no Brasil',
  tipo:'Tema improvável · educação e cultura',
  p:[
    [
      '{r}Monteiro Lobato afirmou que "um país se faz com homens e livros"{/}.',
      'No Brasil, porém, {r}a pesquisa Retratos da Leitura de 2024 mostrou que, pela',
      'primeira vez, os não leitores são maioria{/}. Esse quadro decorre, {t}sobretudo,',
      'da falta de acesso aos livros e da concorrência das telas{/}.'
    ],
    [
      'Em primeiro lugar, o livro ainda é pouco acessível para grande',
      'parte da população. Muitos municípios não têm livraria, as bibliotecas',
      'públicas são escassas ou funcionam em horários restritos, e o livro é',
      'caro para as famílias pobres. {r}A Política Nacional de Leitura e Escrita',
      '(Lei 13.696/2018) prevê a democratização do acesso ao livro{/}. Contudo, sem',
      'bibliotecas, essa lei não chega aos bairros.'
    ],
    [
      'Além disso, as telas disputam o tempo que antes era dedicado à',
      'leitura. Redes sociais e vídeos curtos oferecem estímulos rápidos, o',
      'que dificulta a concentração exigida por um livro. {r}O crítico Antonio',
      'Candido defendia a literatura como um direito humano, essencial à formação',
      'da personalidade{/}. Nesse sentido, perder o hábito de ler empobrece a',
      'capacidade crítica do cidadão.'
    ],
    [
      'Portanto, formar leitores exige acesso e estímulo. Para isso, {p}os',
      'municípios devem ampliar as bibliotecas públicas e escolares, com horários',
      'estendidos, e as escolas devem criar clubes e momentos diários de leitura,',
      'a fim de formar cidadãos mais críticos{/}.'
    ]
  ],
  notas:[
    'Leitura é um tema clássico de atualidade e combina com textos motivadores baseados em pesquisas.',
    'A introdução junta autor (Monteiro Lobato) e dado (Retratos da Leitura), o que reforça a informatividade.',
    'A tese tem uma causa estrutural (o acesso) e uma de comportamento (as telas).',
    'A proposta retoma as duas causas: bibliotecas (D1) e clubes de leitura (D2).'
  ]
}
];
