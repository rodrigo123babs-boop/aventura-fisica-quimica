// El servidor recibe identificadores y señalización SDP; el vídeo usa WebRTC.
export const randomSecret=()=>Array.from(crypto.getRandomValues(new Uint8Array(32)),v=>v.toString(16).padStart(2,'0')).join('');
export async function pairRequest(action,data={},keepalive=false){
 const c=window.AQ_CONFIG;
 if(!c?.url||!c.publishableKey)throw Error('Configura Supabase en docs/js/config.js antes de vincular.');
 const r=await fetch(c.url.replace(/\/$/,'')+'/functions/v1/vincular',{method:'POST',headers:{'Content-Type':'application/json',apikey:c.publishableKey},body:JSON.stringify({action,...data}),cache:'no-store',referrerPolicy:'no-referrer',keepalive,...(keepalive?{}:{signal:AbortSignal.timeout(12000)})});
 let j;try{j=await r.json()}catch{throw Error('La función vincular no está disponible. Revisa el despliegue.');}
 if(!r.ok){let e=Error(j.error||j.message||'Error de conexión');e.status=r.status;throw e}return j;
}
export function phoneLink(base,id,invite){const u=new URL('celular.html',base);u.hash=new URLSearchParams({id,invite}).toString();return u.href}
export function parseInvite(hash){const p=new URLSearchParams(hash.replace(/^#/,'')),id=p.get('id'),invite=p.get('invite');return /^[a-f0-9-]{36}$/.test(id||'')&&/^[a-f0-9]{64}$/.test(invite||'')?{id,invite}:null}
