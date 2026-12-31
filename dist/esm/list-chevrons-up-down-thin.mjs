export const name="list-chevrons-up-down-thin";
export const id="dl_34e9281527834a0bbd5e";
export const url=new URL("../icons/delluna-arrows-chevrons/list-chevrons-up-down/list-chevrons-up-down-thin.svg?v=aa715bb09855a5cbd923577d3d860a009b0ec44da34dcecc1a2ebeff29b64a26",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
