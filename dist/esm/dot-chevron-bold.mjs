export const name="dot-chevron-bold";
export const id="dl_78a1505c2cb74452b801";
export const url=new URL("../icons/delluna-arrows-chevrons/dot-chevron/dot-chevron-bold.svg?v=c53b19f375b7bba47b86b3ae3b3cc64c4ee206d560113492c6d9b3212a657b29",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
