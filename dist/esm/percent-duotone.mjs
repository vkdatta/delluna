export const name="percent-duotone";
export const id="dl_0f20930a5b454b82afd7";
export const url=new URL("../icons/math/operators/percent/percent-duotone.svg?v=fd52fb7203e16246355a64685fc1c570f2df8a0937dd1b282c67bc8ec6379a33",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
