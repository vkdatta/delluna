export const name="list-chevrons-down-up-duotone";
export const id="dl_408edb40eecd4a50970f";
export const url=new URL("../icons/delluna-chevrons-6-weights/list-chevrons-down-up/list-chevrons-down-up-duotone.svg?v=92a2be5c70af5e80adcff2fa268d8965792354bc56e910aba50515ba7b0074f9",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
