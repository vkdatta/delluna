export const name="folded-hands-fill";
export const id="dl_b2f3d2feb90d8c6c51f5";
export const url=new URL("../icons/people/hands-gestures/folded-hands/folded-hands-fill.svg?v=6ba6bd0e01fd48e72a80e9f1411a86903333050f206a5bb62ecfdeb04f2f5ea2",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
