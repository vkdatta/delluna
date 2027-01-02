export const name="local-gas-station-fill";
export const id="dl_45a0ef7043b3940be2da";
export const url=new URL("../icons/transport/traffic-roads-fuel/local-gas-station/local-gas-station-fill.svg?v=d73fc42f9380412c72eb3d48096ff2787c0a6f30e350e69e58a28c431bdae3a7",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
