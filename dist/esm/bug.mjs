export const name="bug";
export const id="dl_bc6eeccfcd784b6283fa";
export const url=new URL("../icons/bug-folder-icons/bug/bug.svg?v=c27024922828f1f51db0760390bb8db916c0edd7532b4528ffd96b54d7cf9b3b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
