export const name="anchor";
export const id="dl_d95a1219c90443918da6";
export const url=new URL("../icons/transport/air-sea/anchor/anchor.svg?v=5d96f589ed0b0e293511d3e301cadb664c9bb57bcbec3e1414679e078029c5e5",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
