export const name="mobile-question-fill";
export const id="dl_fc14d2ad8a890a648781";
export const url=new URL("../icons/mobile/phone/mobile-question/mobile-question-fill.svg?v=652ad07c68bdc88c97742e517ce5b1897f3b3783954829a2a749cee58998b458",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
