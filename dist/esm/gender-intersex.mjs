export const name="gender-intersex";
export const id="dl_ddd43640cbf644bfa3f2";
export const url=new URL("../icons/people/body-demographics/gender-intersex/gender-intersex.svg?v=8de157407b2d96ee83c5a5c161aa0be92665ab00bd979dcf117e03fa94bfcb76",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
