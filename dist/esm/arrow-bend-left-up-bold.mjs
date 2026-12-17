export const name="arrow-bend-left-up-bold";
export const id="dl_d20f53e8f1944035be45";
export const url=new URL("../icons/arrows/straight/arrow-bend-left-up/arrow-bend-left-up-bold.svg?v=b761fb175616172de73ca460d0451a5e923657459d13260e75bbd5240e9893ed",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
