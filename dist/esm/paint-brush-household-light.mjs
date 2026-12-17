export const name="paint-brush-household-light";
export const id="dl_ac92ea2dd45a4a92b47a";
export const url=new URL("../icons/drawing-design/drawing-tools/paint-brush-household/paint-brush-household-light.svg?v=e551e63e95cfc81d2ec5a096a85a70de462f0d19185124ea4c5738da81c268ed",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
