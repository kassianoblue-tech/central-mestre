/* Gerenciador compartilhado de progresso por campanha. */
(function(){
'use strict';
const PREFIX='central-mestre.campanhas.';
const valid=s=>Boolean(s&&typeof s==='object'&&!Array.isArray(s)&&Array.isArray(s.students)&&Array.isArray(s.anchors)&&Array.isArray(s.docs)&&s.gerival);
function storeFor({id,legacyKeys=[],schemaVersion=3}){
  if(!/^[a-z0-9-]+$/.test(id))throw Error('Identificador de campanha inválido');
  const key=PREFIX+id+'.v'+schemaVersion;
  const metaKey=PREFIX+id+'.migration';
  return {key,id,legacyKeys,schemaVersion,
    load(seed){
      try{
        const current=localStorage.getItem(key);
        if(current){const data=JSON.parse(current);if(valid(data))return data;}
        for(const oldKey of legacyKeys){
          const old=localStorage.getItem(oldKey);if(!old)continue;
          let data;try{data=JSON.parse(old)}catch{continue}
          if(!valid(data)||(data.campaignId&&data.campaignId!==id))continue;
          data.campaignId=id;data.schemaVersion=schemaVersion;
          // O registro anterior permanece intacto, facilitando o retorno.
          localStorage.setItem(key,JSON.stringify(data));
          localStorage.setItem(metaKey,JSON.stringify({origem:oldKey,em:new Date().toISOString()}));
          return data;
        }
      }catch(e){console.warn('Falha ao consultar registros antigos; importe um backup caso necessário.',e)}
      const data=seed();data.campaignId=id;data.schemaVersion=schemaVersion;return data;
    },
    save(data){data.campaignId=id;data.schemaVersion=schemaVersion;localStorage.setItem(key,JSON.stringify(data));},
    checkBackup(data){return valid(data)&&(!data.campaignId||data.campaignId===id);},
    originalKeyExists(){try{return legacyKeys.some(k=>localStorage.getItem(k)!=null)}catch{return false}}
  };
}
window.CMStorage={storeFor};
})();