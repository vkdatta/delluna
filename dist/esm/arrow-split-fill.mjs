export const name="arrow-split-fill";
export const id="dl_33a491ed19d12ea68a73";
export const url=new URL("../icons/arrows/straight/arrow-split/arrow-split-fill.svg?v=1b2f848cab6d97ac6660791da1bfc236567122a5e115462e5e963617e9fdbd14",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
