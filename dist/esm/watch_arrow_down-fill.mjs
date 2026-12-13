export const name="watch_arrow_down-fill";
export const id="dl_f3791059a3cc61eeb474";
export const url=new URL("../icons/devices/tablets-wearables/watch_arrow_down/watch_arrow_down-fill.svg?v=5d1d1e64de9c0f49ca3e0288ff9e25b971d197539f705e7aa7b092a4910e7021",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
