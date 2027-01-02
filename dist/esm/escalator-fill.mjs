export const name="escalator-fill";
export const id="dl_129477b03886c8ca02e1";
export const url=new URL("../icons/smart-home/doors-windows-furniture/escalator/escalator-fill.svg?v=0fe2d1f05a2ba6c7ecbf075b1716bf3d4c0167269f77098a8f3f15e0e8b44856",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
