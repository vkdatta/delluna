export const name="number-nine-light";
export const id="dl_5dcd6af46bea4e2ea0a8";
export const url=new URL("../icons/math/numbers/number-nine/number-nine-light.svg?v=9c09488e4163b2cd6a1e76812de8930a85c75e953169170ffa0a605464f57cdf",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
