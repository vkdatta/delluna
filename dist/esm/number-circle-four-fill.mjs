export const name="number-circle-four-fill";
export const id="dl_b5efa43766d64190b9e9";
export const url=new URL("../icons/math/numbers/number-circle-four/number-circle-four-fill.svg?v=8660f059c7610c6ba13d8f1d8c43faefa39eec84cbd4c06c31b954e196725ec9",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
