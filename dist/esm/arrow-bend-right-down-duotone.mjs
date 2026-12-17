export const name="arrow-bend-right-down-duotone";
export const id="dl_868319f42dba424d963e";
export const url=new URL("../icons/arrows/straight/arrow-bend-right-down/arrow-bend-right-down-duotone.svg?v=66e2aebdc8dff1d254f68851bfb4c318c609026439ace7affe66d1b73a1f418a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
