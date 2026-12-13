export const name="hand-coins-fill";
export const id="dl_2485bbf36bda409bb24c";
export const url=new URL("../icons/people/hands-gestures/hand-coins/hand-coins-fill.svg?v=c4adfbda623b5c0c90444d82e5e2ad4203b0f41ea5f7dc25a695273c1d34ea52",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
