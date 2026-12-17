export const name="minus-circle-light";
export const id="dl_b89b11d8629b4a359ee9";
export const url=new URL("../icons/math/operators/minus-circle/minus-circle-light.svg?v=4df6c2d7c95e2c818926ac44613da68203a4fd52ca91f9537c1377d0b64fd653",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
