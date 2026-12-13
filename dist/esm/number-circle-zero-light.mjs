export const name="number-circle-zero-light";
export const id="dl_b37fbac0b12749d8ad80";
export const url=new URL("../icons/math/numbers/number-circle-zero/number-circle-zero-light.svg?v=bcf524b69c395306a485ca1e1b8e3013e40b2fa85f162c0e993d5f56e86980d7",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
