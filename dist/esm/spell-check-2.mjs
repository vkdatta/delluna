export const name="spell-check-2";
export const id="dl_444d13ec990146298468";
export const url=new URL("../icons/ui/selection-controls/spell-check-2/spell-check-2.svg?v=8237657b763a33563a307febb32e399bbf5524e50531470c3331aa448dcedc77",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
