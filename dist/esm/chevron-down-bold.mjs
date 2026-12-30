export const name="chevron-down-bold";
export const id="dl_22a1cabfc3f34812ae58";
export const url=new URL("../icons/delluna-chevrons-6-weights/chevron-down/chevron-down-bold.svg?v=315281063f1617223c7ce6ccc924c6793486eebd48515b49e462f7ecee964a84",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
