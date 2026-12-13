export const name="plus-minus-light";
export const id="dl_b22414d3b8b04e7ea602";
export const url=new URL("../icons/math/operators/plus-minus/plus-minus-light.svg?v=60917de8a0c7d54c4a63206201ba636df5ff5126969b975046f93ad5d82da163",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
