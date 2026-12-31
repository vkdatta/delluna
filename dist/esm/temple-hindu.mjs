export const name="temple-hindu";
export const id="dl_0df33fa5ad3ccc66ba27";
export const url=new URL("../icons/maps-places/buildings/temple-hindu/temple-hindu.svg?v=8f12ce129f44cde59cfb1f74f879106831986b96effdb720915b760c8b85d59b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
