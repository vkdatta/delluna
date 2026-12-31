export const name="arrow-big-up-bold";
export const id="dl_608ac3803d5f415ca074";
export const url=new URL("../icons/delluna-arrows-6-weights/arrow-big-up/arrow-big-up-bold.svg?v=45bc031c11a427a9befe4e670fb5d64ebb4e0b1f36c321ebb09052fdbbab3376",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
