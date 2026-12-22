export const name="number-eight-duotone";
export const id="dl_ab0a5d55a5324ffdb37e";
export const url=new URL("../icons/math/numbers/number-eight/number-eight-duotone.svg?v=ea9e53d864781b42c546e4e7740849b3bf309e3560dfab3e4967e7ed95d1b4ec",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
