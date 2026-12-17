export const name="wifi-remove-duotone";
export const id="dl_5e3d552369c247468f4b";
export const url=new URL("../icons/wifi-icons/wifi-remove/wifi-remove-duotone.svg?v=57b121db8a541d171f15dcec3dcf0bc055942fb805e667c9b65aa8c95f0b7fb2",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
