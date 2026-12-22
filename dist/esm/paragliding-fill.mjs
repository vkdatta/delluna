export const name="paragliding-fill";
export const id="dl_2e2325abecc1d86a8aa6";
export const url=new URL("../icons/transport/air-sea/paragliding/paragliding-fill.svg?v=01a5e586ed111a833da21deda3a504fbc034d1f5817c33973ca648bb3c90abdc",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
