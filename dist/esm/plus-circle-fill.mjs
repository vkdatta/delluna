export const name="plus-circle-fill";
export const id="dl_186973a718e0413e9526";
export const url=new URL("../icons/math/operators/plus-circle/plus-circle-fill.svg?v=7e6b31bae705c568cb7ce2b42fca9d65f85da725bac30f207ee2ce6368abb6c5",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
