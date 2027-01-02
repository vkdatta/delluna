export const name="wall-lamp-fill";
export const id="dl_8cc53d79875670b1a690";
export const url=new URL("../icons/smart-home/lighting/wall-lamp/wall-lamp-fill.svg?v=f0af5bac460f6ed100fde7341192606360c4584a2af19287242dc21633ade84d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
