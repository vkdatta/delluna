export const name="number-one-duotone";
export const id="dl_6f68d869123d4eb98ad9";
export const url=new URL("../icons/math/numbers/number-one/number-one-duotone.svg?v=5c99134efb045977b3f240c7489857a3fe75219543b70c725086b06f0889a469",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
