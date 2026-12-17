export const name="cloud-fog-light";
export const id="dl_cb26cf3e6b2b435390c2";
export const url=new URL("../icons/nature/weather/cloud-fog/cloud-fog-light.svg?v=2fbc060dc8f1e54d053abc385bdc0198559ece255b2d19d37d61611b29dbfd51",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
