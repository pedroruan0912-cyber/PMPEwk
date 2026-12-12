// ---------- post-its de revisão (capítulo 14) ----------
// c = categoria, t = título, l = linhas; *texto* vira negrito
const POSTIT_CATS = {
  prova: 'A prova',
  estr: 'Estrutura',
  con: 'Conectivos',
  gram: 'Gramática',
  rep: 'Repertórios',
  dia: 'Dia da prova'
};
const POSTITS = [
// ---------- A prova ----------
{id:'prova', c:'prova', t:'A prova', l:['*40 pontos*; mínimo de *12* para não ser eliminado','15 a 20 linhas. Minha meta: *exatamente 20*','O que passa da linha 20 não é lido','Caneta esferográfica *azul ou preta*','O rascunho não é corrigido']},
{id:'criterios', c:'prova', t:'Os 4 critérios · 10 pontos cada', l:['*1.* Tema, informatividade e argumentação','*2.* Coesão e coerência','*3.* Estrutura textual','*4.* Gramática, inclusive a *legibilidade*']},
{id:'zero', c:'prova', t:'O que zera (item 12.8)', l:['Fugir do tema','Não fazer dissertação (narração, carta, tópicos)','Lápis ou tinta que não seja azul ou preta','Letra ilegível ou *espaçar letras e palavras*','Não passar para a folha definitiva','Identificar-se: nome, sinal, desenho, recado']},
{id:'tom', c:'prova', t:'Tom de futuro policial', l:['Soluções dentro da *Constituição*, da *lei* e dos *direitos humanos*','Nunca: "bandido bom é bandido morto", pena de morte, ataque a político pelo nome']},
{id:'proibido', c:'prova', t:'Fora da redação', l:['"Eu acho", "na minha opinião"','"A gente", gírias, "etc."','Perguntas e exclamações','"Desde os primórdios", "nos dias de hoje"','Use: "Observa-se que...", "É fundamental que..."']},
{id:'tangenciar', c:'prova', t:'Tangenciar custa caro', l:['Falar do assunto geral sem o recorte não zera, mas derruba o critério 1','Repita as palavras do tema na introdução, nos tópicos frasais e na conclusão']},
{id:'improvavel', c:'prova', t:'Tema improvável (2024: turismo)', l:['O mapa 4-6-6-4 serve para *qualquer* tema','Textos motivadores: ideias sim, *cópia não*','2 causas: Estado, educação, desigualdade, cultura, tecnologia','Coringas: CF arts. *6º, 196, 205, 225*; *ODS*; Bauman; Freire','*Não force* a segurança pública']},

// ---------- Estrutura ----------
{id:'mapa', c:'estr', t:'Mapa 4-6-6-4', l:['Linhas *1 a 4*: introdução','Linhas *5 a 10*: desenvolvimento 1','Linhas *11 a 16*: desenvolvimento 2','Linhas *17 a 20*: conclusão','A última frase termina na linha 20']},
{id:'intro', c:'estr', t:'Introdução · 4 linhas', l:['*1.* Repertório de abertura','*2.* O problema, com as palavras do tema','*3.* *Tese* + anúncio dos 2 argumentos']},
{id:'desenv', c:'estr', t:'Desenvolvimento · 6 linhas', l:['*1.* Tópico frasal: conectivo + argumento','*2.* Repertório que prova o argumento','*3.* Explicação: causa e consequência','*4.* Fechamento ligado ao tema']},
{id:'concl', c:'estr', t:'Conclusão · 4 linhas', l:['Conectivo de conclusão + retomada da tese','Proposta: *agente* + *ação* + *meio* + *finalidade*','Quem? Faz o quê? Como? Para quê?']},
{id:'prop-aulas', c:'estr', t:'Proposta das aulas', l:['Agente + Ação + Meio/Modo + Detalhamento + Efeito','Ideal: *2 ações*, uma para cada tese','Divida os agentes quando o tema pedir (Estado e sociedade)']},
{id:'tese', c:'estr', t:'Fórmula da tese', l:['[Tema] *persiste* / *é essencial*, *sobretudo em razão de* [argumento 1] *e de* [argumento 2].','A tese responde à pergunta do tema']},
{id:'leitura', c:'estr', t:'Ler o tema em 4 passos', l:['*1.* Circule as palavras-chave','*2.* Ache o recorte','*3.* Transforme em pergunta: a tese é a resposta','*4.* Use os textos motivadores, sem copiar']},
{id:'tipos', c:'estr', t:'Tipo de tema → argumentos', l:['"Desafios" → 2 causas ou obstáculos','"Importância" → 2 benefícios','"Impactos" → 2 efeitos','"Caminhos" → 1 causa + 1 solução','Pergunta → 2 razões do seu lado']},
{id:'causas', c:'estr', t:'6 causas coringa (escolha 2)', l:['Omissão ou ineficiência do Estado','Impunidade','Cultura e educação','Desigualdade social','Tecnologia e redes sociais','Desconfiança nas instituições']},
{id:'agentes', c:'estr', t:'Agentes da proposta', l:['Governo Federal / Ministério da Justiça','Governo do Estado / SDS-PE','Polícia Militar','Escolas / Ministério da Educação','Mídia','Congresso, Judiciário, Ministério Público','Família e ONGs']},
{id:'molde-cf', c:'estr', t:'Molde da Constituição', l:['"A Constituição Federal de 1988 assegura, em seu artigo __, __. Entretanto, __ evidencia que essa garantia nem sempre se cumpre na prática. Tal problema está associado à __ e à __."']},
{id:'molde-concl', c:'estr', t:'Molde da conclusão', l:['"Portanto, é necessário enfrentar __. Para isso, [agente] deve [ação], por meio de [meio], a fim de [finalidade]. Somente assim, __."']},

// ---------- Conectivos ----------
{id:'abrir', c:'con', t:'Um conectivo por parágrafo', l:['Introdução: *No entanto*, *Entretanto*','D1: *Em primeiro lugar*, *Primeiramente*','D2: *Além disso*, *Ademais*, *Outrossim*','Conclusão: *Portanto*, *Logo*, *Diante do exposto*']},
{id:'dentro', c:'con', t:'Dentro do parágrafo', l:['Nesse sentido · Sob essa ótica','Isso ocorre porque','de modo que · o que resulta em','Consequentemente · Por conseguinte']},
{id:'causacons', c:'con', t:'Causa, consequência, finalidade', l:['*Causa*: porque, pois, visto que, uma vez que, devido a','*Consequência*: de modo que, por conseguinte, consequentemente','*Finalidade*: a fim de, para que, com o intuito de']},
{id:'concessao', c:'con', t:'Concessão pede subjuntivo', l:['Embora a lei *seja* rígida, ... (nunca "é")','Também: ainda que, mesmo que, conquanto','"Apesar de" vai com infinitivo: apesar de a lei *ser* rígida']},
{id:'troque', c:'con', t:'Troque', l:['onde → *em que* (se não for lugar)','sendo que → *e*','a nível de → *em relação a*','o mesmo → um pronome','ao invés de → *em vez de*','afim de → *a fim de*','na medida que → *à medida que*']},
{id:'varie', c:'con', t:'Varie os conectivos', l:['Três "além disso" custam pontos no critério 2','Se a conclusão abre com "Portanto", não use "portanto" antes','Conectivo errado é incoerência: qual é a relação entre as ideias?']},

// ---------- Gramática ----------
{id:'virgula', c:'gram', t:'Vírgula em 5 regras', l:['✔ depois de conectivo no início da frase','✔ para isolar expressão deslocada','✔ antes de mas, porém, pois, o que','✔ para isolar o aposto','✘ entre sujeito e verbo ou entre verbo e complemento']},
{id:'haver', c:'gram', t:'Haver, existir, fazer', l:['*Havia* muitos casos (haver = existir: singular)','*Existem* muitos problemas','*Faz* dez anos que a lei existe']},
{id:'crase', c:'gram', t:'Crase', l:['Cabe *à* sociedade (a + a)','Leva *a* mudanças (plural sem artigo)','Nunca antes de verbo nem de palavra masculina','*À* medida que']},
{id:'regencia', c:'gram', t:'Regência e pronome', l:['Assistir *ao* problema','Visar *ao* bem-estar','*Parece-me* (não comece frase com me, te, se)']},
{id:'pares', c:'gram', t:'Não confunda', l:['*mas* (oposição) × *mais* (quantidade)','*mal* (oposto de bem) × *mau* (oposto de bom)','*há* (passado) × *a* (futuro, distância)','*tem* (um) × *têm* (vários)']},
{id:'acentos', c:'gram', t:'Acentos', l:['Sem acento: ideia, assembleia, heroico, plateia','Com acento: polícia, violência, público, vítima, índice, contemporâneo']},
{id:'sinonimos', c:'gram', t:'Não repita: troque', l:['violência → criminalidade, essa problemática','polícia → corporação, forças de segurança','Estado → poder público, autoridades','população → sociedade, cidadãos','problema → impasse, desafio, entrave']},
{id:'curtas', c:'gram', t:'Frases curtas', l:['Passou de duas linhas e meia? Divida em duas','Frase curta erra menos','Evite "todos", "nunca", "sempre": use "muitos", "frequentemente"']},

// ---------- Repertórios ----------
{id:'regra-rep', c:'rep', t:'Regra do repertório', l:['*Cite* (quem e o quê) + *explique* + *ligue* ao tema','Um repertório em cada desenvolvimento','Esqueceu o número? Escreva sem ele. Nunca invente']},
{id:'nome', c:'rep', t:'Nome completo primeiro', l:['1ª menção: "*Constituição Federal de 1988*"','Depois: "a Constituição" ou "a Carta Magna"','Nada de siglas sozinhas, como "CF/88"']},
{id:'cf', c:'rep', t:'Constituição Federal de 1988', l:['Art. *5º*: igualdade, vida e segurança','Art. *6º*: direitos sociais','Art. *144*: segurança pública, "dever do Estado, direito e responsabilidade de todos"','Art. *205*: educação','Art. *227*: criança e adolescente, "absoluta prioridade"']},
{id:'pensadores', c:'rep', t:'Pensadores coringa', l:['*Hobbes*: sem Estado, "guerra de todos contra todos"','*Beccaria*: a certeza da punição previne mais que a pena severa','*Durkheim*: anomia, normas fracas favorecem o crime','*Bobbio*: o desafio é proteger os direitos','*Bauman*: modernidade líquida','*Arendt*: banalidade do mal']},
{id:'cidadania', c:'rep', t:'Educação e cidadania', l:['*Paulo Freire*: "Educação não transforma o mundo. Educação muda pessoas. Pessoas transformam o mundo."','*Milton Santos*: "cidadania mutilada"','*Gilberto Dimenstein*: "O Cidadão de Papel"']},
{id:'leis', c:'rep', t:'Leis e documentos coringa', l:['*SUSP* (Lei 13.675/2018): integra as polícias','*Lei Maria da Penha* (Lei 11.340/2006)','*ECA* (Lei 8.069/1990)','*Declaração Universal dos Direitos Humanos* (1948)','*Agenda 2030 da ONU*: ODS 16, paz e justiça']},

// ---------- Dia da prova ----------
{id:'tempo', c:'dia', t:'60 minutos', l:['10 min: ler e planejar','25 min: rascunho','5 min: ajustar para 20 linhas','5 min: revisar a gramática','15 min: passar a limpo']},
{id:'folha', c:'dia', t:'Na folha definitiva', l:['Recuo em todo parágrafo','Não pule linha entre parágrafos','Respeite as margens','Errou? Um traço simples e a palavra certa ao lado','Nada de corretivo']},
{id:'ganhar', c:'dia', t:'Faltou 1 linha', l:['Detalhe o repertório (autor, obra)','Acrescente uma consequência','Inclua um exemplo','Na proposta, acrescente o meio ou a finalidade']},
{id:'perder', c:'dia', t:'Sobrou 1 linha', l:['Troque conectivo longo por "Portanto,"','Corte "extremamente", "muito", "de fato"','Junte frases com "pois" ou "o que"','Tire o segundo exemplo']},
{id:'titulo', c:'dia', t:'Título?', l:['Só se a proposta pedir','Título na linha 1 pode contar como linha e desmontar o 4-6-6-4','No dia, leia a instrução da folha']},
{id:'entregar', c:'dia', t:'Antes de entregar', l:['Recorte do tema e tese clara','20 linhas no 4-6-6-4, com recuo','Sem nome, sinal ou recado','Sem 1ª pessoa','Vírgula, crase, acento e concordância revisados','Tudo passado para a folha definitiva']}
];
