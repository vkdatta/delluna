export const name="barn-duotone";
export const id="dl_cd18ef14b6164dc384fa";
export const url=new URL("../icons/nature/plants-trees/barn/barn-duotone.svg?v=18a3817b330c383ede9f00c5e57e7448ed132cd45cfbaa7baebddb91c755beeb",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
