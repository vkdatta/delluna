export const name="landscape-2-edit";
export const id="dl_73f45b04b5b3b828e851";
export const url=new URL("../icons/nature/space-landscape-fire/landscape-2-edit/landscape-2-edit.svg?v=e3c5c5990607494b58b61bd7d28bfe88ab28b2bf58162e7d3ad0999832a6202f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
