export const name="texture-fill";
export const id="dl_eaa6471cc21038be7cf0";
export const url=new URL("../icons/shapes/lines-dots-patterns/texture/texture-fill.svg?v=6905e21c7e5d165e84e4c1d046f9c64ad7be5e3624c28061fc714cfc650fcae2",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
