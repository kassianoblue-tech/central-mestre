/* Central do Mestre v2 — acréscimos que preservam o estado da v1. */
function v2MigrateState(){
  const seedSoffia=STUDENTS_SEED.find(x=>x.id==='soffia');
  if(!S.profiles) S.profiles={};
  if(!S.meta) S.meta={session:2,period:1,map:'terreo'};
  const soffia=S.students.find(x=>x.id==='soffia');
  if(soffia && !soffia.item?.trim()){
    soffia.item=seedSoffia.item;
    soffia.why=seedSoffia.why;
    soffia.itemConfirmed=true;
  }
  if(soffia?.item===seedSoffia.item)soffia.itemConfirmed=true;
  S.students.forEach(s=>{if(typeof s.portrait!=='string')s.portrait='';if(s.behavior===undefined)s.behavior='';if(s.triggers===undefined)s.triggers='';if(s.affinityNotes===undefined)s.affinityNotes='';});
  S.anchors.forEach(a=>{
    const d=MEMORY_DETAILS[a.pos]||[`Objeto pessoal ligado a ${a.owner}; descrição física ainda a definir.`, 'Local exato do selo ainda a definir.'];
    if(a.description===undefined)a.description=d[0];
    if(a.markLocation===undefined)a.markLocation=d[1];
    if(a.replacementLocation===undefined)a.replacementLocation='A definir';
    if(a.replacementHolder===undefined)a.replacementHolder='';
    if(a.replacementNotes===undefined)a.replacementNotes='';
  });
  S.docs.forEach(d=>{
    if(!d.type)d.type=(DOC_EXTRAS[d.id]?.type||'Secundário');
    if(!d.summary)d.summary=(DOC_EXTRAS[d.id]?.summary||d.clue);
  });
  for(const p of PEOPLE){
    if(!S.profiles[p[0]]){
      let status=p[0]==='Cristiano Sampaio'||p[0]==='Elias Ferreira'||p[0]==='Rafael Nascimento'?'Vivo':
          p[0]==='Amélia Vasconcelos'||p[0]==='Gerival Batista'?'Criatura':
          p[3]?.includes('Eco')?'Eco':'Morto';
      S.profiles[p[0]]={photo:'',status,traits:'',notes:''};
    }
  }
  S.version=2;
  save();
}
v2MigrateState();
// Importações de backups da v1 também recebem os novos campos sem perder os dados existentes.
const v1ImportBackup=importBackup;
importBackup=async function(file){await v1ImportBackup(file);v2MigrateState();render();};

/* A navegação visual controla o MESMO período existente, sem criar estado duplicado. */
function v2PeriodChange(delta){
 const old=S.meta.period,now=Math.max(1,Math.min(7,old+delta));
 if(now===old)return;
 S.meta.period=now;S.gerival.sinoUses=0;
 if(now===4||now===7)S.students.forEach(s=>s.recovered=0);
 log(`Período alterado para ${PERIODS[now-1]} por navegação rápida.`);
 render();
}
function v2MapMarks(p,which){
 if(which==='jogadores')return '';
 return ROOMS.filter(r=>r[3].includes(p)&&(which==='terreo'?r[2].startsWith('Térreo'):r[2].startsWith('Primeiro')))
 .filter(r=>MAP_MARKS[which]?.[r[0]])
 .map(r=>{const pt=MAP_MARKS[which][r[0]];
   return `<button type="button" class="map-marker" style="left:${pt[0]}%;top:${pt[1]}%" title="${h(r[0]+' — '+r[1]+' restaurada')}" aria-label="${h(r[0]+' restaurada')}" data-action="v2-room" data-id="${h(r[0])}"><img src="../../assets/selo.webp" alt="Selo da Permanência"></button>`;
 }).join('');
}
renderMaps=function(){
 const p=S.meta.period,m=S.meta.map;
 return heading('Plantas e Permanência','Marcadores sobre as plantas oficiais; as salas e suas paredes não mudam entre os períodos.')+
 `<div class="v2-period-bar"><button class="btn ghost" data-action="v2-step" data-dir="-1" ${p===1?'disabled':''} aria-label="Horário anterior">‹</button>${label('Período atual',`<select data-change="period">${options(PERIODS.map((n,i)=>[i+1,`${i+1}. ${n}`]),p)}</select>`)}<button class="btn ghost" data-action="v2-step" data-dir="1" ${p===7?'disabled':''} aria-label="Próximo horário">›</button></div>`+
 `<div class="seg margin-top"><button class="${m==='terreo'?'active':''}" data-action="map" data-value="terreo">Térreo</button><button class="${m==='primeiro'?'active':''}" data-action="map" data-value="primeiro">1º andar</button><button class="${m==='jogadores'?'active':''}" data-action="map" data-value="jogadores">Mapa dos jogadores</button></div>`+
 `<div class="grid two margin-top"><div><div class="image-frame map-stage"><div class="map-inner"><img alt="Planta oficial do ${h(m)}" src="../../assets/${m==='terreo'?'planta_terreo.webp':m==='primeiro'?'planta_primeiro.webp':'mapa_jogadores.webp'}" loading="lazy">${v2MapMarks(p,m)}</div></div><p class="hint margin-top">Toque em um selo dourado para identificar a sala. O mapa pode ser deslocado horizontalmente no celular.</p></div>`+
 `<div>${panel(`<p class="eyebrow2">ESTADO TEMPORAL ${p}/7</p><h2>${h(PERIODS[p-1])}</h2><p class="sub">Símbolo dourado = Permanência. Outros ambientes continuam em Ruína, exceto o subsolo.</p><div class="room-grid margin-top">${ROOMS.filter(r=>m==='terreo'?r[2].startsWith('Térreo'):m==='primeiro'?r[2].startsWith('Primeiro'):true).map(r=>`<div class="room ${r[3].includes(p)?'past':''}"><span><b>${h(r[0])}</b><br>${h(r[1])}</span>${r[3].includes(p)?statTag('1964','warn'):statTag('2026')}</div>`).join('')}</div><div class="note margin-top">A escadaria direita está quebrada em Ruína. O subsolo não alterna.</div>`)}</div></div>`;
};

/* Os cartões de documentos são botões; todas as informações ficam no modal. */
renderDocs=function(){
 let docs=S.docs.filter(d=>docFilter==='todos'||d.status===docFilter||(docFilter==='encontrado'&&d.status==='lido'));
 return heading('Acervo de documentos','Toque em um registro para ver seu conteúdo, localização, versões e situação.')+
 `<div class="row between"><div class="seg">${[['todos','Todos'],['encontrado','Encontrados'],['lido','Lidos'],['produzido','Produzidos'],['planejado','Planejados']].map(x=>`<button data-action="doc-filter" data-value="${x[0]}" class="${docFilter===x[0]?'active':''}">${x[1]}</button>`).join('')}</div>${clickBtn('⌕ Buscar','search')}</div>`+
 `<div class="grid two margin-top">${docs.map(d=>{
 const ex=DOC_EXTRAS[d.id]||{},first=ex.variants?.[0]?.image||d.image;
 return `<button class="card v2-document-card" data-action="v2-document" data-id="${d.id}" aria-label="Abrir documento ${h(d.id)}">
 ${first?`<img src="../../assets/${h(first)}" alt="Miniatura ${h(d.id)}" loading="lazy" class="doc-preview">`:'<span class="v2-file-placeholder">▤</span>'}
 <span class="v2-document-text"><span class="v2-meta-line"><b>${h(d.id)}</b>${statTag(d.type||ex.type||'Secundário','warn')} ${statTag(...pstat(d.status))}</span><strong>${h(d.title)}</strong><span class="small muted">${h(d.summary||ex.summary||d.clue)}</span><span class="small gold">Consultar ficha e ${ex.variants?.length?'versões':'imagem'} ›</span></span></button>`;
 }).join('')}</div>`;
};
const oldStatusTag=pstat;
pstat=function(status){if(status==='lido')return ['Lido','ok'];if(status==='perdido')return ['Perdido / destruído','bad'];return oldStatusTag(status);};
function v2DocumentModal(id,variant=0){
 const d=S.docs.find(x=>x.id===id);if(!d)return;
 const ex=DOC_EXTRAS[id]||{},versions=ex.variants||(d.image?[{name:'Imagem do documento',image:d.image}]:[]);
 const current=versions[variant]||versions[0];
 openModal(modalTitle(`${d.id} — ${d.title}`)+
 `<div class="v2-modal-meta">${statTag(d.type||ex.type||'Secundário','warn')} ${statTag(...pstat(d.status))}</div>
 <p class="sub">${h(d.summary||ex.summary||d.clue)}</p>
 <div class="v2-detail-fields margin-top">${label('Tipo',`<select data-change="v2-doc-type" data-id="${id}">${options(['Principal','Secundário','Complementar'],d.type)}</select>`)}
 ${label('Status',`<select data-change="v2-doc-status" data-id="${id}">${options([['planejado','Planejado'],['produzido','Produzido, não encontrado'],['encontrado','Encontrado'],['lido','Lido'],['perdido','Perdido / destruído']],d.status)}</select>`)}</div>
 <div class="margin-top">${label('Localização / acesso',textInput(`doc:${id}:location`,d.location))}</div>
 <div class="margin-top">${label('Informação principal',textarea(`doc:${id}:clue`,d.clue))}</div>
 ${versions.length?`<div class="v2-versions margin-top"><p class="eyebrow2">${versions.length>1?'VERSÕES DO DOCUMENTO':'IMAGEM DO DOCUMENTO'}</p><div class="v2-version-bar">${versions.map((v,i)=>`<button class="btn ${variant===i?'':'ghost'} sm" data-action="v2-document-version" data-id="${id}" data-index="${i}">${h(v.name)}</button>`).join('')}</div><div class="v2-document-image"><img loading="lazy" src="../../assets/${h(current.image)}" alt="${h(current.name)}"></div></div>`:
 '<div class="note margin-top">A imagem desse documento ainda não foi produzida ou anexada.</div>'}
 <div class="margin-top">${label('Anotações do mestre',textarea(`doc:${id}:notes`,d.notes))}</div>
 <div class="actions-bottom">${clickBtn('Fechar','close','','ghost')}</div>`);
}

/* Memórias ativas: quando uma posição é substituída, somente a nova âncora aparece no cartão. */
renderAnchors=function(){return `<div class="memory-layout margin-top">${S.anchors.map(a=>{
 const s=S.students.find(s=>s.id===a.activeStudent),status=s?a.replacementStatus:a.status,recovered=status==='recuperada';
 return `<article class="card memory-card v2-memory-card ${recovered?'v2-recovered':''} ${s?'v2-substituted':''}">
 <header><div class="row"><span class="memory-pos">${String(a.pos).padStart(2,'0')}</span><div><p class="eyebrow2">${s?'ÂNCORA SUBSTITUÍDA · 2026':'ÂNCORA ORIGINAL · 1964'}</p><h3 class="v2-memory-owner">${h(s?s.name:a.owner)}</h3></div></div>${statTag(recovered?'RECUPERADA':s?'SUBSTITUÍDA':pstat(status)[0],recovered?'ok':s?'bad':'warn')}</header>
 ${s?`<div class="v2-substitution-banner">↺ A posição ${a.pos} passou a pertencer a ${h(s.name)} após a morte.</div>`:''}
 <div class="mem-item margin-top">${h(s?(s.itemConfirmed?s.item:'Objeto afetivo a confirmar'):a.item)}</div>
 <p class="small muted">${h(s?(s.why||'Significado afetivo ainda não descrito'):(a.description||'Descrição em elaboração'))}</p>
 <p class="small"><b>Local do símbolo:</b> ${h(s?'A definir conforme o objeto':a.markLocation)}</p>
 <div class="form-grid margin-top">${label('Onde está a Memória ativa',textInput(`anchor:${a.pos}:${s?'replacementLocation':'location'}`,s?a.replacementLocation:a.location))}
 ${label('Situação',`<select data-change="${s?'anchor-replacement-status':'anchor-status'}" data-pos="${a.pos}">${options([['nao_localizada','Não localizada'],['localizada','Localizada'],['recuperada','Recuperada']],status)}</select>`)}</div>
 <div class="margin-top">${label('Posse / responsável',textInput(`anchor:${a.pos}:${s?'replacementHolder':'holder'}`,s?a.replacementHolder:a.holder))}</div>
 ${!s?`<div class="margin-top">${label('Descrição física',textarea(`anchor:${a.pos}:description`,a.description))}</div><div class="margin-top">${label('Onde está o selo',textInput(`anchor:${a.pos}:markLocation`,a.markLocation))}</div>`:''}
 <div class="margin-top">${label('Observações',textInput(`anchor:${a.pos}:${s?'replacementNotes':'notes'}`,s?a.replacementNotes:a.notes))}</div>
 <div class="actions-bottom">${clickBtn('Vincular estudante morto','bind-dialog',`data-pos="${a.pos}"`,'ghost sm')}${s?clickBtn('Ver registro de 1964','v2-original',`data-pos="${a.pos}"`,'ghost sm'):''}${s?clickBtn('Restaurar original','restore-anchor',`data-pos="${a.pos}"`,'danger sm'):''}</div></article>`;
 }).join('')}</div>`;};
renderMemories=function(){return heading('Memórias dos estudantes','Quinze posições rituais, objetos afetivos e substituições.')+
 `<div class="note">Rosa: Boneca de Pano recuperada por Cristiano. Pedro: posição 15 substituída; objeto ainda sujeito à sua confirmação. <b>Ressonância Memorial</b>: conceito reservado para a reta final, sem bônus mecânico definido.</div>
 <div class="row between margin-top"><div class="seg"><button class="${memTab==='ativas'?'active':''}" data-action="mem-tab" data-value="ativas">15 Âncoras</button><button class="${memTab==='potenciais'?'active':''}" data-action="mem-tab" data-value="potenciais">Turma de 2026</button></div>${clickBtn('Ver Selo','show-selo','','ghost sm')}</div>`+
 (memTab==='ativas'?renderAnchors():renderPotentialMemories());};
function v2Historical(pos){let a=S.anchors.find(a=>a.pos===pos);if(!a)return;
 openModal(modalTitle(`Registro original · posição ${String(pos).padStart(2,'0')}`)+
 `<p><b>${h(a.owner)}</b> · Turma de 1964</p><p>Memória original: <b>${h(a.item)}</b></p><p class="sub">${h(a.description)}</p><p class="small"><b>Selo:</b> ${h(a.markLocation)}</p><p class="small"><b>Última localização original:</b> ${h(a.location)}</p><p class="small"><b>Condição histórica:</b> ${h(a.status)}</p><p class="sub">Este objeto continua registrado como vestígio histórico, mas não ocupa mais a posição ritual ativa.</p>`);
}

/* Personagens: cartão compacto com imagem, status e EM compartilhado. */
function v2Photo(src,name){return src?`<img class="v2-avatar" src="${h(src)}" alt="Retrato de ${h(name)}">`:
 `<span class="v2-avatar v2-avatar-placeholder" aria-hidden="true">${h(name.split(' ').slice(0,2).map(t=>t[0]).join('').toUpperCase())}</span>`;}
renderCharacters=function(){
 const students=S.students.map(s=>({name:s.name,kind:s.role==='npc'?'Aluno NPC':'Jogador',photo:s.portrait||'',status:s.alive?'Vivo':'Morto',id:s.id,stress:s.stress}));
 const people=PEOPLE.map(p=>({name:p[0],kind:p[3],photo:S.profiles[p[0]]?.photo||'',status:S.profiles[p[0]]?.status||'A definir'}));
 const card=(x)=>`<button class="card v2-character-card" data-action="v2-character" data-id="${h(x.name)}">${v2Photo(x.photo,x.name)}<span class="v2-char-info"><strong>${h(x.name)}</strong><small>${h(x.kind)}</small>${x.id&&S.students.find(s=>s.id===x.id)?.role==='npc'?`<span class="v2-mini-em">EM ${x.stress}/6 ${emBar(x.stress)}</span>`:''}</span>${statTag(x.status,x.status==='Morto'?'bad':x.status==='Vivo'?'ok':'warn')}</button>`;
 return heading('Personagens','Foto, nome, condição e EM em destaque; toque para abrir a ficha completa.')+
 `<h2>Turma de 2026</h2><div class="grid two margin-top">${students.map(card).join('')}</div><h2 class="margin-top">Funcionários, ecos e adultos</h2><div class="grid two margin-top">${people.map(card).join('')}</div>`;
};
function v2CharacterModal(name){
 const s=S.students.find(x=>x.name===name),p=PEOPLE.find(x=>x[0]===name),prof=S.profiles[name]||{};
 if(!s&&!p)return;
 const img=s?s.portrait:prof.photo,role=s?(s.role==='npc'?'Aluno NPC · 16 anos':'Personagem jogador'):p[1];
 const rel=RELATIONS.find(x=>x[0]===name);
 openModal(modalTitle(name)+`<div class="v2-profile-top">${v2Photo(img,name)}<div><p class="eyebrow2">${h(role)}</p><div class="v2-modal-meta">${statTag(s?(s.alive?'Vivo':'Morto'):(prof.status||'A definir'),s?(s.alive?'ok':'bad'):'warn')}</div>${s&&s.role==='npc'?`<div class="small">Estresse Mental: <b>${s.stress}/6</b>${emBar(s.stress)}</div>`:''}</div></div>
 <div class="margin-top">${label('Fotografia do personagem (opcional)',`<input type="file" accept="image/*" data-v2-photo="${h(name)}">`)}</div>
 ${s?`<div class="margin-top">${label('Condição',`<select data-change="student-alive" data-id="${h(s.id)}">${options([['vivo','Vivo'],['morto','Morto']],s.alive?'vivo':'morto')}</select>`)}</div>
 <p><b>Características:</b> ${h(s.traits)}</p>
 ${rel?`<p class="small"><b>Afinidades:</b> ${h(rel[1])}</p><p class="small"><b>Convívio difícil:</b> ${h(rel[2])}</p><p class="small muted">${h(rel[3])}</p>`:''}
 <p><b>Objeto afetivo:</b> ${h(s.item||'A definir')}${s.itemConfirmed?' (confirmado)':''}</p>
 <p class="sub">${h(s.why||'Motivo afetivo a definir')}</p>
 <div class="margin-top">${label('Comportamento sob pressão',textarea(`student:${s.id}:behavior`,s.behavior||''))}</div>
 <div class="margin-top">${label('Gatilhos de estresse observados',textarea(`student:${s.id}:triggers`,s.triggers||''))}</div>
 <div class="margin-top">${label('Vínculos e afinidades adicionais',textarea(`student:${s.id}:affinityNotes`,s.affinityNotes||''))}</div>
 <div class="margin-top">${label('Observações da mesa',textarea(`student:${s.id}:notes`,s.notes))}</div>
 <div class="actions-bottom">${clickBtn('Editar objeto em Memórias','go-mem',`data-id="${s.id}"`)}</div>`:
 `<p class="sub">${h(p[2])}</p><div class="margin-top">${label('Condição',`<select data-change="v2-person-status" data-name="${h(name)}">${options(['Vivo','Morto','Eco','Criatura','Desaparecido','A definir'],prof.status||'A definir')}</select>`)}</div>
 <div class="margin-top">${label('Características e interpretação',textarea(`profile:${name}:traits`,prof.traits||''))}</div>
 <div class="margin-top">${label('Observações do mestre',textarea(`profile:${name}:notes`,prof.notes||''))}</div>`}
 <div class="actions-bottom">${clickBtn('Fechar','close','','ghost')}</div>`);
}
function v2RoomDetail(id){let r=ROOMS.find(x=>x[0]===id);if(!r)return;
 openModal(modalTitle(`${r[0]} · ${r[1]}`)+`<p><b>Setor:</b> ${h(r[2])}</p><p><b>Horário atual:</b> ${h(PERIODS[S.meta.period-1])}</p><div class="note">${r[3].includes(S.meta.period)?'Restaurada — Permanência (1964)':'Ruína (2026)'}</div><p class="small muted">Períodos de restauração: ${r[3].length?r[3].map(n=>PERIODS[n-1]).join(', '):'Não definidos / nenhum nesta matriz'}.</p>`);
}
async function v2SetPhoto(file,name){
 if(!file)return;
 if(file.size>12e6){toast('Imagem muito grande: escolha uma com menos de 12 MB.');return;}
 const url=URL.createObjectURL(file);
 try{
   const img=new Image(); await new Promise((resolve,reject)=>{img.onload=resolve;img.onerror=reject;img.src=url;});
   const can=document.createElement('canvas'),scale=Math.min(1,360/img.width,360/img.height);
   can.width=Math.max(1,Math.round(img.width*scale));can.height=Math.max(1,Math.round(img.height*scale));
   can.getContext('2d').drawImage(img,0,0,can.width,can.height);
   const src=can.toDataURL('image/webp',.70),s=S.students.find(s=>s.name===name);
   if(s)s.portrait=src;else if(S.profiles[name])S.profiles[name].photo=src;
   save();render();v2CharacterModal(name);
   toast('Fotografia guardada neste dispositivo.');
 }catch{toast('Não foi possível abrir a imagem.');}finally{URL.revokeObjectURL(url);}
}
// Os eventos v2 usam o mesmo documento, o mesmo estado e os mesmos modais existentes.
document.addEventListener('click',e=>{
 const el=e.target.closest('[data-action]');if(!el)return;
 const a=el.dataset.action,id=el.dataset.id;
 if(a==='v2-step')v2PeriodChange(Number(el.dataset.dir));
 else if(a==='v2-room')v2RoomDetail(id);
 else if(a==='v2-document')v2DocumentModal(id);
 else if(a==='v2-document-version')v2DocumentModal(id,Number(el.dataset.index));
 else if(a==='v2-original')v2Historical(Number(el.dataset.pos));
 else if(a==='v2-character')v2CharacterModal(id);
});
document.addEventListener('input',e=>{
 const bind=e.target.dataset.bind;
 if(!bind?.startsWith('profile:'))return;
 const [,name,field]=bind.split(':');if(!S.profiles[name])return;
 S.profiles[name][field]=e.target.value;save();
});
document.addEventListener('change',e=>{
 const el=e.target,ty=el.dataset.change;
 if(el.dataset.v2Photo){v2SetPhoto(el.files[0],el.dataset.v2Photo);return;}
 if(ty==='v2-doc-status'||ty==='v2-doc-type'){
  const d=S.docs.find(x=>x.id===el.dataset.id);if(!d)return;
  d[ty==='v2-doc-status'?'status':'type']=el.value;
  if(ty==='v2-doc-status')log(`Documento ${d.id}: ${el.value}.`);
  save();render();v2DocumentModal(d.id);return;
 }
 if(ty==='student-alive'){const s=S.students.find(x=>x.id===el.dataset.id);if(s&&view==='personagens')v2CharacterModal(s.name);}
 if(ty==='v2-person-status'){if(S.profiles[el.dataset.name])S.profiles[el.dataset.name].status=el.value;save();render();v2CharacterModal(el.dataset.name);}
});
// A aba de Memórias inicia com o estado e o registro real das posições, não as fichas inventadas.
render();
