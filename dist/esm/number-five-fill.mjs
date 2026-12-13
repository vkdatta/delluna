export const name="number-five-fill";
export const id="dl_827bb16edcb84d96ae55";
export const url=new URL("../icons/math/numbers/number-five/number-five-fill.svg?v=4b2f785609bfdb7fde2b184bcbaa8fda1c21113aaf32db0dd6d64ce232dd526b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
