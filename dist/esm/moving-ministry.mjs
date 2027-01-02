export const name="moving-ministry";
export const id="dl_b702661dbe123b03ffde";
export const url=new URL("../icons/misc/other/moving-ministry/moving-ministry.svg?v=5edc9bee69c340784e07744eaf0746bf182221db98c7c54d5bad93c22fe35f6f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
