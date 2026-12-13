export const name="number-circle-nine-fill";
export const id="dl_f09a9643f3e34dafa4e4";
export const url=new URL("../icons/math/numbers/number-circle-nine/number-circle-nine-fill.svg?v=ee7dc0ab454165e3acb9cf66e46a3e9592e6bf58cb498d1a6f0d5b59479d9a8d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
