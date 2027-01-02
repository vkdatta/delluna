export const name="keep-fill";
export const id="dl_253e7443a2f74fd6c268";
export const url=new URL("../icons/symbols/ratings-favorites/keep/keep-fill.svg?v=17837a5e52c61d4b3df792fef6a5875a7ad9c99e9c5d52c480dbf393782ecfd8",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
