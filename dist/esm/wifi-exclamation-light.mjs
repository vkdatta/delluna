export const name="wifi-exclamation-light";
export const id="dl_f614e79eadcd471f982e";
export const url=new URL("../icons/wifi-icons/wifi-exclamation/wifi-exclamation-light.svg?v=763e7544bbfbe8f785c33ec73449ef34bf3d0b7e7a467eeed8d1edd70186123c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
