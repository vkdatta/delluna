export const name="chevrons-right-thin";
export const id="dl_6bf5517c7bb2433c9c10";
export const url=new URL("../icons/delluna-chevrons-6-weights/chevrons-right/chevrons-right-thin.svg?v=5ce13dabbde4a999ac4a0f7e2d680cb1453a78492678a0276e9534be2a62622a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
