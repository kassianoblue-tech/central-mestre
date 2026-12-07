/* Dados iniciais verificados no Dossiê do Mestre — Edição Pós-Sessão 01. */
const STUDENTS_SEED = [
 {id:'ana',name:'Ana Clara Souza',role:'npc',traits:'Empática, conciliadora, cuidadosa e altruísta',item:'Pulseira de miçangas com um pequeno coração',why:'Objeto que ela toca quando precisa de coragem.'},
 {id:'augustos',name:'Augustos Cerra de Cerqueira',role:'player',traits:'Personagem jogador; personalidade definida em mesa',item:'',why:''},
 {id:'bianca',name:'Bianca Alves',role:'npc',traits:'Independente, reservada, determinada e orgulhosa',item:'Fones de ouvido gastos, com adesivo desbotado',why:'Refúgio pessoal quando quer ficar sozinha.'},
 {id:'caio',name:'Caio Ribeiro',role:'npc',traits:'Prático, desconfiado, habilidoso e racional',item:'Pequeno conjunto de chaves de precisão num estojo',why:'O objeto que costuma levar para consertar coisas.'},
 {id:'davi',name:'Davi Oliveira',role:'npc',traits:'Brincalhão, irreverente, falante e espirituoso',item:'Caneta de quatro cores com uma inscrição feita à mão',why:'Usa a caneta para desenhar e disfarçar o nervosismo.'},
 {id:'gabriel',name:'Gabriel Santos',role:'npc',traits:'Protetor, atlético, solidário e corajoso',item:'Munhequeira esportiva bordada com suas iniciais',why:'Acompanha seus treinos e competições.'},
 {id:'isabela',name:'Isabela Martins',role:'npc',traits:'Criativa, observadora, artística e introspectiva',item:'Caderno de desenhos com a capa remendada',why:'Guarda ideias e retratos que ela não mostra facilmente.'},
 {id:'julia',name:'Júlia Andrade',role:'npc',traits:'Observadora, discreta, analítica e cautelosa',item:'Caderneta pequena de capa azul, cheia de anotações',why:'Tem suas observações pessoais e lembranças.'},
 {id:'larissa',name:'Larissa Menezes',role:'npc',traits:'Questionadora, cética, direta e perspicaz',item:'Pingente de metal preso a uma corrente curta',why:'Carrega constantemente, mesmo sem falar sobre ele.'},
 {id:'mariana',name:'Mariana Costa',role:'npc',traits:'Organizada, responsável, prestativa e controladora',item:'Agenda escolar com bilhetes guardados no bolso interno',why:'Reúne compromissos e recados afetivos.'},
 {id:'matheus',name:'Matheus Ferreira',role:'npc',traits:'Impulsivo, teimoso, leal e impaciente',item:'Cordão trançado usado como pulseira',why:'Toca o nó quando fica nervoso.'},
 {id:'pedro',name:'Pedro Almeida',role:'npc',traits:'Ansioso, sensível, gentil e inseguro',item:'Chaveiro de feltro em formato de estrela',why:'Proposta a validar: um objeto pequeno que trazia para se sentir seguro.'},
 {id:'samuel',name:'Samuel Rocha',role:'npc',traits:'Curioso, estudioso, entusiasmado e detalhista',item:'Álbum de recortes históricos feito à mão',why:'Sua coleção pessoal de fatos e notícias antigas.'},
 {id:'soffia',name:'Soffia Carvalho',role:'player',traits:'Personagem jogadora; personalidade definida em mesa',item:'Pelúcia do tigre da Nestlé',why:'Tem a pelúcia desde bebê e a levava para qualquer lugar, sempre com ela.'},
 {id:'vitoria',name:'Vitória Nascimento',role:'npc',traits:'Comunicativa, curiosa, expressiva e sociável',item:'Câmera digital compacta com uma alça colorida',why:'Registra momentos e amizades.'}
];
const ORIGINAL_MEMORIES = [
 ['Antônio de Almeida','Medalha do pai'],['Beatriz Nogueira','Caderno de anotações'],['Clara Menezes','Carta da mãe'],['Daniel Farias','Relógio de bolso'],['Ester Carvalho','Fita de cabelo da irmã'],['Francisco Lima','Ferramenta do avô'],['Helena Prado','Fotografia da família'],['João Batista Costa','Canivete gravado'],['Lúcia Fernandes','Livro de poemas'],['Marcos Oliveira','Troféu escolar'],['Marta Dantas','Chave de caixa de lembranças'],['Paulo Henrique Reis','Anel do pai'],['Rosa Maria Santos','Boneca de Pano'],['Sebastião Araújo','Lenço bordado'],['Teresa Cristina Moura','Marcador artesanal']
];
const DOC_DATA = [
 ['D01','Convite institucional','Antes da excursão','Carta falsificada; Elias organizou a visita.','produzido','d01.webp'],
 ['D02','Livro da Guarita','G01 — Guarita','Lídia entrou em 06/12/1964 sem saída registrada.','produzido','d02.webp'],
 ['D03','Regulamento disciplinar','Acesso ao pátio','Proibições e conduta; não revela as regras paranormais.','encontrado','d03.webp'],
 ['D04','Fotografia dos funcionários','T06 — Refeitório','Rosto de Amélia; rosto de Gerival rasurado em dourado.','produzido','d04.webp'],
 ['D05','Anotações de Lídia','T07 — Sala dos Professores','Suspeitas escritas antes da fuga de 06/12.','produzido','d05.webp'],
 ['D06','Recorte de jornal de 1986','T12 — Biblioteca','Indícios de investigação posterior; ligação com Elias não é explícita.','planejado',''],
 ['D07','Laudos médicos','T13 — Enfermaria','Sintomas, atendimentos e contenção; conferir cronologia.','produzido','d07.webp'],
 ['D08','Circular de Simone','T14 — Coordenação','Convocação de 15 alunos para Sala 01 às 8h de 12/12/1964.','produzido','d08.webp'],
 ['D09','Livro de Chamada','Sala de Aula 01','Registro impossível de 2026 em 1964; Pedro PRESENTE.','encontrado','d09.webp'],
 ['D10','Livro de Ocorrências de Gerival','A08 — Armário de Gerival','Punições praticadas, rota e portão.','planejado',''],
 ['D11','Inventário de pertences confiscados','A definir','Papel dos objetos afetivos recolhidos.','planejado',''],
 ['D12','Caderno de Daniel','A definir','Comparação de relógios e padrão temporal.','planejado',''],
 ['D13','Demissão de Joaquim','A definir','Resistência à disciplina e substituição.','planejado',''],
 ['D14','Ficha de Edmundo','T08 — Arquivo','Datas administrativas incompatíveis com sua morte.','planejado',''],
 ['D15','Projeto de Permanência','Diretoria / subsolo (proposta)','Quinze posições rituais; revelação tardia.','planejado',''],
 ['D16','Desenho de Rosa','Dormitório Feminino B (proposta)','Ligação íntima entre Rosa, a boneca e as quinze carteiras.','planejado',''],
 ['D17','Bilhete de Sebastião','Dormitório Masculino (proposta)','Tentativa de fuga e punição.','planejado',''],
 ['D18','Carta de Clara','A definir','Denúncia e proteção de colegas.','planejado',''],
 ['D19','Notas de manutenção de Nestor','Setor de serviço (proposta)','Acesso físico que pode ser desbloqueado.','planejado',''],
 ['D20','Notas de Tereza','A04 — Armário de Tereza','Reação de materiais e relógios ao tempo.','planejado',''],
 ['D21','Rascunho de Benedito','A02 — Armário de Benedito','Rondas do Inspetor.','planejado',''],
 ['D22','Carta da família de Marta','A definir','Afeto e uma chave familiar.','planejado',''],
 ['D23','Inventário de instrumentos experimentais','T08 — Arquivo Geral','Indica o Visor em T10 — Laboratório.','planejado',''],
 ['D24','Termo de recolhimento de material','T08 — Arquivo Geral','Indica o Sino sob responsabilidade de Simone em T14.','planejado','']
];
const LOCKERS = [
 ['A01','Lídia Sampaio','T09 — Secretaria','D05, denúncia incompleta e lembrança pessoal'],
 ['A02','Benedito Rocha','Sala de Aula 02','D21 — horas de fiscalização'],
 ['A03','Germina Ferreira','T11 — Cozinha','Croqui de manutenção e bilhete'],
 ['A04','Tereza Brandão','T10 — Laboratório','D20 e observações dos relógios'],
 ['A05','Simone Azevedo','T14 — Coordenação','Fita de Ester (posição 05; proposta) e recibo'],
 ['A06','Armando Ribeiro','T13 — Enfermaria','Solicitação médica negada e materiais'],
 ['A07','Álvaro Monteiro','T12 — Biblioteca','Fragmento de tradução'],
 ['A08','Gerival Batista','G01 — Guarita','D10 e chave do Arquivo T08'],
 ['A09','Amélia Vasconcelos','T08 — Arquivo Geral','Carta, retrato e chave da Diretoria T15']
];
const ROOMS = [
 ['G01','Guarita de Gerival','Térreo externo',[1,7]], ['T04','Sanitário Feminino','Térreo',[]],['T05','Sanitário Masculino','Térreo',[]],
 ['T06','Refeitório','Térreo',[4,7]],['T07','Sala dos Professores','Térreo',[1,6]],['T08','Arquivo Geral','Térreo',[3,6]],['T09','Secretaria','Térreo',[1,6]],['T10','Laboratório de Ciências','Térreo',[2,5]],['T11','Cozinha e Despensa','Térreo',[4,7]],['T12','Biblioteca','Térreo',[3,4]],['T13','Enfermaria','Térreo',[]],['T14','Coordenação','Térreo',[2,5]],['T15','Diretoria','Térreo',[3,6]],['T16','Depósito','Térreo',[]],
 ['1A03','Sala de Aula 01','Primeiro andar',[2,5]],['1A04','Sala de Aula 02','Primeiro andar',[2,6]],['1A07','Sala de Estudos','Primeiro andar',[]],['1A05','Sala de Aula 03','Primeiro andar',[3,6]],['1A06','Sala de Aula 04','Primeiro andar',[3,5]],['1A08','Dormitório Feminino A','Primeiro andar',[1,7]],['1A09','Dormitório Feminino B','Primeiro andar',[1,7]],['1A10','Banheiro Feminino','Primeiro andar',[1,7]],['1A11','Dormitório Masculino A','Primeiro andar',[1,7]],['1A12','Dormitório Masculino B','Primeiro andar',[1,7]],['1A13','Banheiro Masculino','Primeiro andar',[1,7]]
];
const PERIODS=['Entrada e Chamada','Primeira Aula','Segunda Aula','Intervalo','Terceira Aula','Quarta Aula','Recolhimento'];
const SURTOS=['Fuga desesperada','Pânico descontrolado','Paralisia','Agressividade','Dissociação temporal','Paranoia acusatória'];
const PEOPLE=[
 ['Cristiano Sampaio','Professor protagonista · 2026','Nascido em 1974. Filho de Lídia Sampaio. Recuperou a Boneca de Pano (Rosa) e a mantém na mochila. Reconheceu a plaqueta da mãe na T07. Matéria e personalidade são decisões do jogador.','Protagonista'],
 ['Elias Ferreira','Guia · 2026','64 anos. Filho de Germina. Investiga o instituto desde 1986; falsificou o convite para preservar a manifestação. Vítimas anteriores não substituíram âncoras.','Adulto NPC'],
 ['Rafael Nascimento','Monitor · 2026','24 anos. Acompanha o grupo, confere presenças e auxilia os adolescentes. Pode receber ficha completa.','Adulto NPC'],
 ['Amélia Vasconcelos','Diretora · 1964','Responsável pelo ritual. A forma plena fica ligada à Sala do Ritual; projeções punitivas podem aparecer antes.','Criatura / responsável'],
 ['Simone Azevedo','Coordenadora · 1964','Cúmplice da seleção dos quinze. Eco consciente. Pode ajudar a afastar Amélia se sua pendência for resolvida.','Eco adulto'],
 ['Gerival Batista','Inspetor · 1964','Criatura disciplinar. Ouve, vê e fareja muito bem, mas não é onisciente. Fiscaliza Ruína e Permanência.','Criatura'],
 ['Armando Ribeiro','Enfermeiro · 1964','Coagido, escondeu laudos. Eco consciente; pode dar suporte médico.','Eco adulto'],
 ['Germina Ferreira','Zeladora · 1964','Mãe de Elias; ajudou Lídia a fugir. Eco consciente que deseja denunciar Amélia.','Eco adulto'],
 ['Álvaro Monteiro','Professor de História · 1964','Traduziu o Livro das Permanências. Eco residual; conhece a relação entre lembranças e objetos.','Eco adulto'],
 ['Benedito Rocha','Professor de Matemática · 1964','Coagido. Eco residual que conhece as rondas e hábitos de Gerival.','Eco adulto'],
 ['Tereza Brandão','Professora de Ciências · 1964','Opositora, investigou distorções temporais. Eco consciente.','Eco adulto'],
 ['Lídia Sampaio','Professora de Português · 1964','Fugiu em 06/12/1964 com ajuda de Germina; mãe de Cristiano; morreu em 2020.','Histórica'],
 ['Joaquim Dantas','Antigo inspetor · até 1958','Demitido após libertar estudante punida; substituído por Gerival.','Histórico'],
 ['Edmundo Pires','Funcionário · até 1959','Morto em experiência. Ficha funcional manteve registros de presença.','Histórico'],
 ['Nestor Almeida','Manutenção · desaparecido 1963','Investigou acessos vedados e informou Germina antes de desaparecer.','Histórico']
];
const RELATIONS=[
 ['Augustos Cerra de Cerqueira','Matheus Ferreira; Isabela Martins','Pedro Almeida','Soffia é neutra na visão de Cerra.'],
 ['Soffia Carvalho','Larissa Menezes; Gabriel Santos','Augustos Cerra de Cerqueira','O desconforto de Soffia com Cerra não é necessariamente recíproco.'],
 ['Cristiano Sampaio','Larissa Menezes; Samuel Rocha; Soffia Carvalho','Bianca Alves; Matheus Ferreira','Afinidade positiva do professor concede +1d20, enquanto relação difícil aplica −5.']
];

/* Metadados adicionais da edição móvel v2: não substituem o conteúdo histórico. */
const DOC_EXTRAS = {
 D01:{type:'Principal',summary:'Carta que originou a excursão.'},
 D02:{type:'Complementar',summary:'Registros de acesso e o último rastro de Lídia.'},
 D03:{type:'Principal',summary:'O aviso de disciplina encontrado na sessão 01.'},
 D04:{type:'Complementar',summary:'Registro fotográfico dos funcionários do instituto.'},
 D05:{type:'Secundário',summary:'Anotações pessoais de Lídia antes da fuga.'},
 D06:{type:'Secundário',summary:'Investigações posteriores ao desaparecimento.'},
 D07:{type:'Secundário',summary:'Dois laudos diferentes, ambos relevantes.',variants:[{name:'Laudo médico 01',image:'d07_laudo_1.webp'},{name:'Laudo médico 02',image:'d07_laudo_2.webp'}]},
 D08:{type:'Secundário',summary:'Circular manuscrita de Simone.'},
 D09:{type:'Principal',summary:'Livro de Chamada: antes e depois da morte de Pedro.',variants:[{name:'Registro inicial — sem presenças',image:'d09_inicial.webp'},{name:'Registro após Pedro — PRESENTE',image:'d09.webp'}]},
 D10:{type:'Principal',summary:'Procedimentos e rondas de Gerival.'}, D11:{type:'Principal',summary:'Objetos pessoais e recolhimentos.'},
 D12:{type:'Secundário',summary:'Anotações sobre as mudanças temporais.'}, D13:{type:'Complementar',summary:'Substituição do antigo inspetor.'},
 D14:{type:'Complementar',summary:'Inconsistências nos registros administrativos.'}, D15:{type:'Principal',summary:'Revelação parcial da Permanência.'},
 D16:{type:'Complementar',summary:'O desenho de Rosa relacionado à boneca.'}, D17:{type:'Complementar',summary:'Tentativa de fuga descrita por Sebastião.'},
 D18:{type:'Complementar',summary:'Carta pessoal e denúncia.'}, D19:{type:'Secundário',summary:'Informações úteis de manutenção.'},
 D20:{type:'Secundário',summary:'Materiais e passagem do tempo.'}, D21:{type:'Secundário',summary:'Pistas sobre a ronda de Gerival.'},
 D22:{type:'Complementar',summary:'Lembrança e correspondência familiar.'},
 D23:{type:'Principal',summary:'Indica onde procurar o Visor.'}, D24:{type:'Principal',summary:'Indica a guarda do Sino da Dispensa.'}
};
const MEMORY_DETAILS = {
 5:['Fita de cabelo antiga que pertenceu à irmã de Ester.','A definir'],
 13:['Boneca de pano velha, suja e rasgada, com vestido xadrez costurado ao corpo, botões no rosto e cabelos de lã.','Nas costas da boneca, bordado com linhas douradas gastas.']
};
const MAP_MARKS = {
 terreo:{G01:[31.8,83.4],T04:[31.6,47.5],T05:[46.8,47.5],T06:[11.8,24.2],T07:[23,20.5],T08:[38,20.7],T09:[55,20.4],T10:[68.2,23.7],T11:[11.4,43],T12:[11.5,57],T13:[11.5,72.4],T14:[68.3,44.1],T15:[68.2,58.4],T16:[68.2,72.3]},
 primeiro:{'1A03':[10.6,24.2],'1A04':[23,24.2],'1A07':[38.6,24.2],'1A05':[54.3,24.2],'1A06':[68.3,24.2],'1A08':[11.7,46.3],'1A09':[11.7,60.1],'1A10':[11.7,75.6],'1A11':[67.3,46.3],'1A12':[67.3,60.1],'1A13':[67.3,75.5]}
};
