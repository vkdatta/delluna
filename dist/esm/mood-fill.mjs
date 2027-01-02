export const name="mood-fill";
export const id="dl_108e3459e213a000d1c1";
export const url=new URL("../icons/people/faces-emotions/mood/mood-fill.svg?v=0a4842f0ad7313df98ea16f2357a99e8fd165a8a8ece1b10fba55258990b6451",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
