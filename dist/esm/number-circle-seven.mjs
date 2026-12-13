export const name="number-circle-seven";
export const id="dl_a2866c65028047c69d3e";
export const url=new URL("../icons/math/numbers/number-circle-seven/number-circle-seven.svg?v=9b5d257b99e21619fc2c928f50d0f67258eb5bd25c98a865bf5b2e6776f40a93",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
