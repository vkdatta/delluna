export const name="baby-light";
export const id="dl_40903c83259845789909";
export const url=new URL("../icons/people/body-demographics/baby/baby-light.svg?v=e22a1e3b42bb75dccca04bcaa9a8f5ac8fef7f74aa243e8cd15128c42db38aaf",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
