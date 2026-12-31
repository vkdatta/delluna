export const name="remove";
export const id="dl_027bb681cf4e81107975";
export const url=new URL("../icons/math/operators/remove/remove.svg?v=12616a9b25cd71d1c40f5dd2ea891214e52d5ab296e400b98e033c8a4583f1d9",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
